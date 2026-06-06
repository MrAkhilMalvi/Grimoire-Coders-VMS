const express = require("express");
const rfqCtrl = require("../controllers/quotations");
const auth = require("../helpers/auth");

const quotations = express.Router();

quotations.route("/submit").post(auth.verifyToken, rfqCtrl.submit_quotation);

quotations.route("/update").post(auth.verifyToken, rfqCtrl.update_quotation);

quotations.route("/vendor/list").post(auth.verifyToken, rfqCtrl.get_vendor_quotations);

quotations.route("/compare").post(auth.verifyToken, rfqCtrl.compare_quotations);

module.exports = quotations;