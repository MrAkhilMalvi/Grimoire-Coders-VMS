const express = require("express");
const dashboardCtrl = require("../controllers/dashboard");
const auth = require("../helpers/auth");

const dashboard = express.Router();

dashboard.get("/summary", auth.verifyToken, dashboardCtrl.get_dashboard_summary);

module.exports = dashboard;
