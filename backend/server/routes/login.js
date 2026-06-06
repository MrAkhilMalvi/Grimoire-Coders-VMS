const express = require("express");
//const { celebrate, Segments } = require("celebrate");
const loginCtrl = require("../controllers/login");
//const paramValidation = require("../validations/login");


const login = express.Router();

login.route("/signup").post(loginCtrl.signup);

login.route("/verifyOtp").post(loginCtrl.verifyOtp);

login.route("/login").post(loginCtrl.loginUser);


module.exports = login;
