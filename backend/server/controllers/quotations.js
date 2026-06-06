const pgClient = require("../../config/db");
const httpStatus = require("http-status");
const APIError = require("../helpers/APIError");
const auth = require("../helpers/auth");

async function submit_quotation(req, res, next) {
    try {
        const { rfq_id, vendor_id, delivery_days, notes, items } = req.body;



        // Create the quotation in the database
        const result = await pgClient.query(
            "SELECT * FROM submit_quotation($1, $2, $3, $4, $5 :: jsonb)AS quotation_id",
            [rfq_id, vendor_id, delivery_days, notes, JSON.stringify(items)]
        );

        res.status(200).json({
            success: true,
            quotation_id: result.rows[0].quotation_id,
        });
    } catch (error) {
        next(error);
    }
}

async function update_quotation(req, res, next) {
    try {
        const { quotation_id, delivery_days, notes, items } = req.body;

        // Validate request data
        if (!quotation_id || !Array.isArray(items) || items.length === 0) {
            throw new APIError(httpStatus.BAD_REQUEST, "Invalid request data");
        }

        // Update the quotation in the database
        const result = await pgClient.query(
            "SELECT * FROM update_quotation($1, $2, $3, $4 :: jsonb)",
            [quotation_id, delivery_days, notes, JSON.stringify(items)]
        );

        res.status(200).json({
            success: true,
            data: result.rows[0],
        });

    } catch (error) {
        next(error);
    }
}

async function get_vendor_quotations(req, res, next) {
    try {
        const { vendor_id } = req.body;

        const result = await pgClient.query(
            "SELECT * FROM get_vendor_quotations($1)",
            [vendor_id]
        );

        res.status(200).json({
            success: true,
            data: result.rows,
        });
    } catch (error) {
        next(error);
    }
}

async function compare_quotations(req, res, next) {
    try {
        const { rfq_id } = req.body;

        const result = await pgClient.query(
            "SELECT * FROM compare_quotations($1)",
            [rfq_id]
        );

        res.status(200).json({
            success: true,
            data: result.rows,
        });
    } catch (error) {
        next(error);
    }
}

module.exports = { submit_quotation, update_quotation, get_vendor_quotations, compare_quotations };