const express = require("express");
const loginRoutes = require("./login.js");
const otpRoutes = require("./otp-email.js");
const forgotPasswordRoutes = require("./forgot-password.js");
const vendorRoutes = require("./vendor.js");
const rfqRoutes = require("./rfq.js");

const router = express.Router();

router.use('/auth', loginRoutes);
router.use('/otp', otpRoutes);
router.use('/forgot-password', forgotPasswordRoutes);
router.use('/vendor', vendorRoutes);
router.use('/rfq', rfqRoutes);

module.exports = router;
