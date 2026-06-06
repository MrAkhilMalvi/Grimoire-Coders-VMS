const express = require("express");

const forgotemailCtrl = require("../controllers/forgot-password");

const forgotemail = express.Router();

forgotemail.route("/verify/email").post(forgotemailCtrl.forgotPassword);

forgotemail.route("/verifyOTP").post(forgotemailCtrl.verifyOtp);

forgotemail.route("/update/password").post(forgotemailCtrl.setPassword);

module.exports = forgotemail;