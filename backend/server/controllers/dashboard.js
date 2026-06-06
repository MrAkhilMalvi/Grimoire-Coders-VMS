const pgClient = require("../../config/db");
const httpStatus = require("http-status");
const APIError = require("../helpers/APIError");
const auth = require("../helpers/auth");

async function get_dashboard_summary(req, res, next) {
    try {
      const user_id = req.user.user_id;
      console.log("Authenticated user ID for dashboard summary:", user_id);
  
      const result = await pgClient.query(
        "SELECT * FROM get_dashboard_summary($1)",
        [user_id]
      );
  
      if (result.rows.length === 0 || !result.rows) {
        return res.status(404).json({
          success: false,
          message: "No dashboard summary found",
        });
      }
  
      res.status(200).json({
        success: true,
        data: result.rows[0],
      });   
    } catch (error) {
      next(error);
    }
  }

  module.exports = {
    get_dashboard_summary
  };