const express = require("express");
const vendorCtrl = require("../controllers/vendor");

const vendor = express.Router();

vendor.route("/add").post(vendorCtrl.create_vendor);

vendor.route("/list").get(vendorCtrl.listVendors);

vendor.route("/update").post(vendorCtrl.update_vendor);

vendor.route("/get/id").post(vendorCtrl.get_vendors_by_id);

vendor.route("/change/status").post(vendorCtrl.change_vendor_status);

vendor.route("/category/add").post(vendorCtrl.insert_vendor_category);

vendor.route("/category/list").get(vendorCtrl.list_vendor_category);    

module.exports = vendor;