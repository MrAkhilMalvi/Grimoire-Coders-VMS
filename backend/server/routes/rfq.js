const express = require("express");
const rfqCtrl = require("../controllers/rfq");
const auth = require("../helpers/auth");

const rfq = express.Router();

rfq.route("/add").post(auth.verifyToken, rfqCtrl.create_rfq);

rfq.route("/update").post(auth.verifyToken, rfqCtrl.update_rfq);

rfq.route("/assign/vendor").post(auth.verifyToken, rfqCtrl.assign_vendor_to_rfq);

rfq.route("/list").get(auth.verifyToken, rfqCtrl.get_rfq_list);

rfq.route("/details").post(auth.verifyToken, rfqCtrl.get_rfq_details);

module.exports = rfq;
