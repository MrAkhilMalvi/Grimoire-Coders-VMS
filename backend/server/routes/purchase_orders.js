const express = require("express");
const purchaseCtrl = require("../controllers/purchase_orders");
const auth = require("../helpers/auth");

const purchaseOrders = express.Router();

purchaseOrders.route("/create").post(auth.verifyToken, purchaseCtrl.generate_purchase_order);

purchaseOrders.route("/get").get(auth.verifyToken, purchaseCtrl.get_purchase_orders);

purchaseOrders.route("/get/id").post(auth.verifyToken, purchaseCtrl.get_purchase_order);

module.exports = purchaseOrders;