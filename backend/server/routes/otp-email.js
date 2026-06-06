const express = require("express");

const otpCtrl = require("../controllers/otp-email");

const otp = express.Router();

otp.route("/SendEmail").post(otpCtrl.EmailsendOTP);

otp.route("/SendOTP").post(otpCtrl.SendOTP);

module.exports = otp;