const express = require("express");
const approvalsCtrl = require("../controllers/approvals");
const auth = require("../helpers/auth");
const approvals = express.Router();

approvals.route("/approve").post(auth.verifyToken, approvalsCtrl.approve_quotation);

approvals.route("/reject").post(auth.verifyToken, approvalsCtrl.reject_quotation);

approvals.route("/history").post(auth.verifyToken, approvalsCtrl.get_approval_history);

module.exports = approvals;