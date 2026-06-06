const config = require("config");
const bcrypt = require('bcrypt');
const nodemailer = require("nodemailer");
const httpStatus = require("http-status");
const APIError = require("../helpers/APIError");
const redisClient = require("../../config/redis.mjs").default;
// const axios = require("axios");

//5 day expire otp validation
let saltRounds = 10;
const email ="shreekesharworld12@gmail.com"; //config.get("App.email");
const configenv = 'development';//config.get("App.config");

// ENV variables
const MAIL_USER = process.env.MAIL_USER; // email.MAIL_USER;
const MAIL_PASS = process.env.MAIL_PASS; // email.MAIL_PASS;

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user:MAIL_USER,   // your gmail
    pass: MAIL_PASS  // google app password (not normal password)
  },
});

async function SendOTP(req, res, next) {
  try {

    const { mobile } = req.body;

    if (!mobile) {

      const err = new APIError("Please signup first your mobile number not meet.", httpStatus.OK, true, true);

      return next(err);
    }

    const redisKey = `signup_${mobile}`;
    const isLoggedIn = await redisClient.get(redisKey);

    if (!isLoggedIn) {
      const err = new APIError("Please signup first.", httpStatus.OK, true, true);
      return next(err);
    }

    try {

      const otp = await getRandomOTP(mobile);

      const formData = {
        To: parseInt(mobile),
        From: config.get("App.2faSms.senderId")
      };

      if (mobile) {
        formData.VAR1 = mobile;
        formData.VAR2 = otp;
        formData.VAR3 = getTimeInIst();
        formData.TemplateName = config.get("App.2faSms.schoolOtpTemplate");
      } else {
        formData.TemplateName = config.get("App.2faSms.boardOtpTemplate");
        formData.VAR1 = otp;
      }

      if (!configenv.env || configenv.env === "development") {
        console.log('OTP ==> ' + otp);
        return res.json({
          success: true,
          message: `${otp}, OTP sent to your mobile number ${mobile}.`
        });
      }

      if (response.status === 200) {
        return res.json({
          success: true,
          message: ` OTP sent to your mobile number ${mobile}.`,
          otp: otp,
        });
      }

      return res.status(500).json({
        success: false
      })

    } catch (error) {
      next(error);
    }

  } catch (error) {
    next(error);
  }
}

// new version of code with redis data
async function getRandomOTP(mobile) {

  const otp = Math.floor(Math.random() * 900000) + 100000;
  const redisKey = `otp_${mobile}`;
console.log("Generated OTP:", otp, "for mobile:", mobile);
  try {

    const existing = await redisClient.get(redisKey);

    if (existing) {
      await redisClient.del(redisKey);
    }

    await redisClient.set(redisKey, otp.toString()); // store as string
    await redisClient.expire(redisKey, 600); // 10 minutes

    return await otp;

  } catch (error) {
     throw new APIError("OTP not sent. Please try again.", httpStatus.OK, true, true);
  }
}

/**
 * returns current date/time in IST format
 * @return {[type]} [date time]
 */

function getTimeInIst() {
  var currentTime = new Date();
  var currentOffset = currentTime.getTimezoneOffset();
  var ISTOffset = 330; // IST offset UTC +5:30
  var ISTTime = new Date(
    currentTime.getTime() + (ISTOffset + currentOffset) * 60000
  );
  return ISTTime.toLocaleString();
}

async function getHashPassword(password) {
  try {
    const hash = await bcrypt.hash(password, saltRounds);
    return hash
  } catch (error) {
    throw error;
  }
}

async function comparePassword(userPassword, dbPassword) {
  try {

    const isMatch = await bcrypt.compare(userPassword, dbPassword);

    if (!isMatch) {
      return false;
    }
    return true;
  } catch (error) {
    throw new APIError(error, httpStatus.UNAUTHORIZED, true, true);
  }

}

async function sendOTPEmail(email, otp ,first_name) {
  const mailOptions = {
    from: `"VENDER BRIDGE" <${MAIL_USER}>`,
    to: email,
    subject: "Your Verification OTP",
    html: `
      <div style="max-width: 480px; margin: 20px auto; padding: 25px; 
                  background: #ffffff; border-radius: 10px; 
                  border: 1px solid #e6e6e6; 
                  font-family: 'Arial', sans-serif;">

         <h2 style="margin: 0; font-size: 22px; color: #222;">Hello ${first_name},</h2>
    
        <p style="font-size: 15px; color: #555; margin-top: 15px;">
          Thank you for using our service. Your One-Time Password (OTP) for verification is:
        </p>
    
        <div style="margin: 25px 0; text-align: center;">
          <span style="
              font-size: 40px; 
              font-weight: bold; 
              letter-spacing: 6px;
              color: #2c3e50;">
            ${otp}
          </span>
        </div>
    
        <p style="font-size: 14px; color: #555; margin-top: 10px;">
          This OTP is valid for <strong>10 minutes</strong>.  
          Do not share this code with anyone for security reasons.
        </p>
    
        <hr style="margin: 25px 0; border: none; border-top: 1px solid #eee;" />
    
        <p style="font-size: 12px; color: #888; text-align: center;">
          If you did not request this, please ignore this email or contact support immediately.
        </p>
    
        <p style="font-size: 12px; color: #666; text-align: center; margin-top: 5px;">
          © ${new Date().getFullYear()} Vender Bridge – All Rights Reserved.
        </p>
      </div>
    `
  };

  return transporter.sendMail(mailOptions);
}

async function EmailsendOTP(req, res, next) {
  try {

    const { email, first_name } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required"
      });
    }
    
    const otp = await getRandomOTP(email);
    const data = JSON.stringify({ otp });
    console.log("OTP stored in Redis for email:", data);

    // TODO: Save OTP to database with expiry
    const otps = await redisClient.set(email, data, { EX: 600 });

    await sendOTPEmail(email, otp ,first_name);

     // DEVELOPMENT MODE
    //  if (process.env.NODE_ENV === "development") {
    //   return res.json({
    //     success: true,
    //     message: "Email OTP sent successfully",
    //     otp: otp
    //   });
    // }

    // PRODUCTION MODE
    return res.json({
      success: true,
      message: "Email OTP sent successfully"
    });

  } catch (err) {
    return next(err);
  }
};

module.exports = { EmailsendOTP, SendOTP, getHashPassword, comparePassword };