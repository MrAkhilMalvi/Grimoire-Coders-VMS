const pgClient = require("../../config/db");
const httpStatus = require("http-status");
const APIError = require("../helpers/APIError");
const auth = require("../helpers/auth");

async function create_vendor(req, res, next) {
    try {
      const { category_id, company_name, gst_number, contact_person , email, phone, address, city, state, country } = req.body;
      console.log("Received vendor data:", req.body);

      const result = await pgClient.query(
        "SELECT * FROM create_vendor($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)",
        [category_id, company_name, gst_number, contact_person, email, phone, address, city, state, country]
      );

      console.log("Database result:", result.rows[0]);

      res.status(200).json({
        success: true,
        data: result.rows[0],
      });
    } catch (error) {
      next(error);
    }
  }

  async function listVendors(req, res, next) {  
    try {
      const result = await pgClient.query("SELECT * FROM get_vendors()");

      if (result.rows.length === 0 || !result.rows) {
        return res.status(404).json({
          success: false,
          message: "No vendors found",
        });
      }

      res.status(200).json({
        success: true,
        data: result.rows,
      });
    } catch (error) {
      next(error);
    }
  } 

async function update_vendor(req, res, next) {
    try {
      const { vendor_id, category_id, company_name, gst_number, contact_person = null, email, phone, address, city, state, country } = req.body;
      console.log("Received vendor data:", req.body);

      const result = await pgClient.query(
        "SELECT * FROM update_vendor($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)",
        [vendor_id, category_id, company_name, gst_number, contact_person, email, phone, address, city, state, country]
      );

      console.log("Database result:", result.rows[0]);

      res.status(200).json({
        success: true,
        data: result.rows[0],
      });
    } catch (error) {
      next(error);
    }
  }

async function get_vendors_by_id(req, res, next) {
    try {
      const { vendor_id } = req.body;
      console.log("Received vendor ID:", vendor_id);

      const result = await pgClient.query(
        "SELECT * FROM get_vendor_by_id($1)",
        [vendor_id]
      );

      console.log("Database result:", result.rows[0]);

      res.status(200).json({
        success: true,
        data: result.rows[0],
      });
    } catch (error) {
      next(error);
    }
  }

async function change_vendor_status(req, res, next) {
    try {
      const { vendor_id, status } = req.body;
      console.log("Received vendor status change data:", req.body);

      const result = await pgClient.query(
        "SELECT * FROM change_vendor_status($1,$2)",
        [vendor_id, status]
      );

      console.log("Database result:", result.rows[0]);

      res.status(200).json({
        success: true,
        data: result.rows[0],
      });
    } catch (error) {
      next(error);
    }
  } 

async function insert_vendor_category(req, res, next) {
  try {
    const { category_name ,description } = req.body;
    console.log("Received vendor category data:", req.body);

    const result = await pgClient.query(
      "SELECT * FROM insert_vendor_category($1, $2)",
      [category_name, description]
    );

    console.log("Database result:", result.rows[0]);

    res.status(200).json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
}

async function list_vendor_category(req, res, next) {
  try {
    const result = await pgClient.query("SELECT * FROM get_vendor_categories()");

    res.status(200).json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { create_vendor , listVendors, get_vendors_by_id , update_vendor, change_vendor_status, insert_vendor_category, list_vendor_category };