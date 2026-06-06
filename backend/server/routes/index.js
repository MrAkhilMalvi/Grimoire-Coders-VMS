const express = require("express");
const loginRoutes = require("./login.js");
const otpRoutes = require("./otp-email.js");
const forgotPasswordRoutes = require("./forgot-password.js");
const vendorRoutes = require("./vendor.js");
const rfqRoutes = require("./rfq.js");
const approvalsRoutes = require("./approvals.js");
const quotationsRoutes = require("./quotations.js");
const dashboardRoutes = require("./dashboard.js");
const invoicesRoutes = require("./invoices.js");
const purchaseOrdersRoutes = require("./purchase_orders.js");

const router = express.Router();

router.use('/auth', loginRoutes);
router.use('/otp', otpRoutes);
router.use('/forgot-password', forgotPasswordRoutes);
router.use('/vendor', vendorRoutes);
router.use('/rfq', rfqRoutes);
router.use('/approvals', approvalsRoutes);
router.use('/quotations', quotationsRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/invoices', invoicesRoutes);
router.use('/purchase-orders', purchaseOrdersRoutes);


module.exports = router;
