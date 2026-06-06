const pgClient = require("../../config/db");
const httpStatus = require("http-status");
const APIError = require("../helpers/APIError");
const auth = require("../helpers/auth");

async function generate_invoice(req, res, next) {
    try {
        const { po_id } = req.body;

        const result = await pgClient.query(
            "SELECT * FROM generate_invoice($1)",
            [po_id]
        );

        if (result.rows.length === 0 || !result.rows) {
            return res.status(404).json({
                success: false,
                message: "No invoice found"
            });

        }
    } catch (error) {
        next(error);
    }
}

async function get_invoice(req, res, next) {
    try {
        const { invoice_id } = req.params;

        const result = await pgClient.query(
            "SELECT * FROM get_invoice($1)",
            [invoice_id]
        );

        if (result.rows.length === 0 || !result.rows) {
            return res.status(404).json({
                success: false,
                message: "No invoice found"
            });

        }
    } catch (error) {
        next(error);
    }
}


async function send_invoice_email(req, res, next) {
    try {

        const { invoice_id, email } = req.body;

        const result = await pgClient.query(
            "SELECT * FROM send_invoice_email($1, $2)",
            [invoice_id, email]
        );

        if (result.rows.length === 0 || !result.rows) {
            return res.status(404).json({
                success: false,
                message: "Failed to send invoice email"
            });
        }

        res.status(200).json({
            success: true,
            data: result.rows[0]
        });


    } catch (error) {
        next(error);
    }
}

module.exports = {
    generate_invoice,
    get_invoice,
    send_invoice_email
};