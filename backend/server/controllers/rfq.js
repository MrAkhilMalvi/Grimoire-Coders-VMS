const pgClient = require("../../config/db");
const httpStatus = require("http-status");
const APIError = require("../helpers/APIError");
const auth = require("../helpers/auth");

async function create_rfq(req, res, next) {
    try {

         
        const  created_by  = req.user.user_id;
        console.log("Authenticated user ID:", created_by);
        const { title, description, deadline, attachment_url ,items } = req.body;

        const result = await pgClient.query(
            "SELECT * FROM create_rfq($1, $2, $3, $4, $5, $6 :: jsonb)AS rfq_id",
            [title, description, deadline, attachment_url, created_by, JSON.stringify(items)]
        );

        res.status(201).json({
            success: true,
            rfq_id: result.rows[0].rfq_id,
        });
    } catch (error) {
        next(error);
    }
}

async function update_rfq(req, res, next) {
    try {
        const  created_by  = req.user.user_id;

        const { id, title, description, deadline, attachment_url, items } = req.body;

        const result = await pgClient.query(
            "SELECT * FROM update_rfq($1, $2, $3, $4, $5, $6, $7 :: jsonb)",
            [id, title, description, deadline, attachment_url, created_by, JSON.stringify(items)]
        );

        res.status(200).json({
            success: true,
            data: result.rows[0],
        });
    } catch (error) {
        next(error);
    }
}

async function assign_vendor_to_rfq(req, res, next) {
    try {
        const { vendor_id, rfq_id } = req.body;
        console.log("Assigning vendor to RFQ:", { vendor_id, rfq_id });

        const result = await pgClient.query(
            "SELECT * FROM assign_vendor_to_rfq($1, $2)",
            [rfq_id, vendor_id]
        );

        res.status(200).json({
            success: true,
            data: result.rows[0],
        });
    } catch (error) {
        next(error);
    }
}

async function get_rfq_details(req, res, next) {
    try {
        const { rfq_id } = req.body;

        const result = await pgClient.query(
            "SELECT * FROM get_rfq_details($1)",
            [rfq_id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "RFQ not found",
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

async function get_rfq_list(req, res, next) {
    try {
        const result = await pgClient.query("SELECT * FROM get_rfq_list()");

        res.status(200).json({
            success: true,
            data: result.rows,
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    create_rfq,
    update_rfq,
    assign_vendor_to_rfq,
    get_rfq_details,
    get_rfq_list
};