const express = require("express");
const invoiceCtrl = require("../controllers/invoices");
const auth = require("../helpers/auth");

const invoices = express.Router();

invoices.route("/generate").post(auth.verifyToken, invoiceCtrl.generate_invoice);

invoices.route("/get").post(auth.verifyToken, invoiceCtrl.get_invoice);

invoices.route("/send-email").post(auth.verifyToken, invoiceCtrl.send_invoice_email);

module.exports = invoices;