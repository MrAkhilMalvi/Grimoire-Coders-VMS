const pgClient = require("../../config/db");
const httpStatus = require("http-status");
const APIError = require("../helpers/APIError");
const auth = require("../helpers/auth");

async function generate_purchase_order(req, res, next) {
    try {
        const user_id = req.user_id
        const { quotation_id } = req.body;

        const result = await pgClient.query(
            "SELECT * FROM generate_purchase_order($1, $2)",
            [user_id, quotation_id]
        );

        if (result.rows.length === 0 || !result.rows) {
            return res.status(404).json({
                success: false,
                message: "No purchase order found",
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

async function get_purchase_order(req, res, next) {
    try {

        const { po_id } = req.params;

        const result = await pgClient.query(
            "SELECT * FROM get_purchase_order($1)",
            [po_id]
        );

        if (result.rows.length === 0 || !result.rows) {
            return res.status(404).json({
                success: false,
                message: "No purchase order found",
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

async function get_purchase_orders(req, res, next) {
    try {

        const result = await pgClient.query("SELECT * FROM get_purchase_orders()", []);

        if (result.rows.length === 0 || !result.rows) {
            return res.status(404).json({
                success: false,
                message: "No purchase orders found"
            });
        }

        res.status(200).json({
            success: true,
            data: result.rows
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    generate_purchase_order,
    get_purchase_order,
    get_purchase_orders
};