

const pgClient = require("../../config/db");
const otpEmail = require("./otp-email");
const redisClient = require("../../config/redis.mjs").default;
const httpStatus = require("http-status");
const APIError = require("../helpers/APIError");
const auth = require("../helpers/auth");

async function signup(req, res, next) {
    try {
      const { first_name,last_name,role,country, email, mobile, password, credential_Type } = req.body;
     
  
      const userExists = await pgClient.query(
        "SELECT * FROM check_user_exists ($1,$2)",
        [email, mobile]
      );
  
      if (userExists.rows[0].check_user_exists === true) {
        return next(
          new APIError("User already exists", httpStatus.BAD_REQUEST, true, true)
        );
      }
      // hash password
      const hashPassword = await otpEmail.getHashPassword(password);
  
      const tempUser = JSON.stringify({
        first_name,
        last_name,
        email,
        mobile,
        password: hashPassword,
        role,
        country,
        credential_Type,
      });
  
      if (credential_Type !== "MOBILE") {
        await redisClient.set(`signup_${email}`, tempUser, { EX: 300 });
      } else {
        await redisClient.set(`signup_${mobile}`, tempUser, { EX: 300 });
      }
  
      res.json({ success: true });
    } catch (error) {
      next(error);
    }
  }

  async function verifyOtp(req, res, next) {
    try {
      const { email, otp } = req.body;
  
      const verify_type = email;
  
      if (!verify_type) {
        return next(
          new APIError("Your send data wrong", httpStatus.BAD_REQUEST, true, true)
        );
      }
  
      const otpKey = `otp_${verify_type}`;
      const redisOtp = await redisClient.get(otpKey);
  
      // ❌ redisOtp is null → OTP expired or not generated
      if (!redisOtp) {
        return next(
          new APIError(
            "OTP expired or not found",
            httpStatus.BAD_REQUEST,
            true,
            true
          )
        );
      }
  
      // ❌ incorrect comparison before
      // ✔ correct comparison
      if (parseInt(redisOtp) !== otp) {
        return next(
          new APIError("Invalid OTP", httpStatus.BAD_REQUEST, true, true)
        );
      }
  
      // Get signup stored data
      const dataKey = `signup_${verify_type}`;
      const signupDataJson = await redisClient.get(dataKey);
  
      if (!signupDataJson) {
        return next(
          new APIError(
            "Signup data expired. Please signup again.",
            httpStatus.BAD_REQUEST,
            true,
            true
          )
        );
      }
  
      const signupData = JSON.parse(signupDataJson);
  
      // TODO: INSERT USER  DATA TO DATABASE
      const result = await pgClient.query(
        "SELECT * FROM auth_register($1,$2,$3,$4,$5,$6)",
        [
            signupData.role,
            signupData.first_name,
            signupData.last_name,
            signupData.email,
            signupData.mobile,
            signupData.password
        ]
      );
  
      if (!result) {
        return next(
          new APIError(
            "THE DATA INSERT NOT SUCCESS FULL.",
            httpStatus.BAD_REQUEST,
            true,
            true
          )
        );
      }
      await redisClient.del(otpKey);
      await redisClient.del(dataKey);
  
      const jwtToken = auth.createToken(result);
  
      return res.json({
        success: true,
        message: "successfully LOGIN",
        result: result.rows[0],
        token: jwtToken,
      });
    } catch (err) {
      next(err);
    }
  }

  async function loginUser(req, res, next) {
    try {
      const { email, mobile, password } = req.body;
  
      if (!email && !mobile) {
        return res.status(400).json({
          status: false,
          message: "Email or Mobile is required",
        });
      }
  
      if (!password) {
        return res.status(400).json({
          status: false,
          message: "Password is required",
        });
      }
  
      const emailOrMobile = email ? email : mobile;
  
      // Step 1: Fetch user from DB
      const data = await pgClient.query("SELECT * FROM auth_user_login($1)", [
        emailOrMobile,
      ]);
  
      if (data.rows.length === 0) {
        return res.status(404).json({
          status: false,
          message: "User not found",
        });
      }
  
      const result = data.rows[0];
  
      // Step 2: Compare Password
      const isMatch = await otpEmail.comparePassword(password, result.password_hash);
  
      if (!isMatch) {
        return res.status(401).json({
          status: false,
          message: "Invalid password",
        });
      }
  
      // Step 3: Remove password before sending response
      delete result.password_hash;
  
      const user = {
        user_id: result.user_id,
        first_name: result.first_name,
        last_name : result.last_name,
        email: result.user_email,
        mobileno: result.user_phone,
        role_code: result.role_code,
      };
  
      const jwtToken = auth.createToken(result);
  
      return res.status(200).json({
        status: true,
        message: "Login successful",
        data: user,
        token: jwtToken,
      });
    } catch (error) {
      console.error("Login Error:", error);
  
      return res.status(500).json({
        status: false,
        message: error?.message || "Internal server error",
      });
    }
  }

  module.exports = { signup, verifyOtp, loginUser };