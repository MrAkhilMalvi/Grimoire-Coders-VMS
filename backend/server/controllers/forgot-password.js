const pgClient = require("../../config/db");
const otpEmail = require("./otp-email");
const redisClient = require("../../config/redis.mjs").default;
const httpStatus = require("http-status");
const APIError = require("../helpers/APIError");
const auth = require("../helpers/auth");

async function forgotPassword(req, res, next) {
    try {
      const { email } = req.body;
      const mobile = req.body.mobile || null;
  
      const userExists = await pgClient.query(
        "SELECT * FROM user_forgot_password($1)",
        [email]
      );
  
      // Store forgot session (email-based)
      const data = await redisClient.set(
        `forgot_key_${email}`,

        JSON.stringify({ email, mobile }),
        { EX: 300 } // 5 minutes
      );

  
      return res.json({
        success: true,
        message: "OTP sent successfully",
        result: userExists.rows[0]
      });
  
    } catch (error) {
      let err =null;
      if (error.code === "P0001") {
        err = new APIError(error.message,400, true, true);
      } else {
        err = new APIError(
          error.message || "Database query failed",
          500,
          true,
          true
        );
      }
      next(err);
    }
  }

  async function verifyOtp(req, res, next) {
    try {
        const { email, otp } = req.body;

        const verify_type =  email;

  
        if (!verify_type) {
            return next(new APIError("Your send data wrong", httpStatus.BAD_REQUEST, true, true));
        }

        const otpKey = `otp_${verify_type}`;
        const redisOtp = await redisClient.get(otpKey);

        // ❌ redisOtp is null → OTP expired or not generated
        if (!redisOtp) {
            return next(new APIError("OTP expired or not found", httpStatus.BAD_REQUEST, true, true));
        }

        // ❌ incorrect comparison before
        // ✔ correct comparison
        if (parseInt(redisOtp) !== otp) {
            return next(new APIError("Invalid OTP", httpStatus.BAD_REQUEST, true, true));
        }

        // Get signup stored data
        const dataKey = `forgot_key_${verify_type}`;
        console.log("Data key for Redis:", dataKey);
        const signupDataJson = await redisClient.get(dataKey);

        if (!signupDataJson) {
            return next(new APIError("Signup data expired. Please signup again.", httpStatus.BAD_REQUEST, true, true));
        }

        const signupData = JSON.parse(signupDataJson);

        const userExists = await pgClient.query("SELECT * FROM user_forgot_password_verify ($1)", [email]);

        if (!userExists.rows[0] || !userExists) {
            return next(new APIError("User  are not already exists", httpStatus.BAD_REQUEST, true, true));
        }

        await redisClient.del(otpKey);
        await redisClient.del(dataKey);

        return res.json({
            success: true,
            message: " verify successfully ",
            result: userExists.rows[0]
        });

    } catch (err) {
        next(err);
    }
}

async function setPassword(req, res, next) {
    const { email, password, user_id } = req.body;

    try {
        // hash password
        const hashPassword = await otpEmail.getHashPassword(password);

        const result = await pgClient.query(
            "SELECT * FROM user_forgot_password_update_password($1,$2,$3)",
            [email, hashPassword, user_id]
        );
        // if (!result.rows[0]?.success) {
        //     return next(new APIError("User does not exist or invalid email details does not match", httpStatus.BAD_REQUEST, true, true));
        // }
        res.send({ success: true, result: "Password saved successfully" });
    } catch (error) {
        next(error);
    }
};

module.exports = { forgotPassword, verifyOtp, setPassword };