const pgClient = require("../../config/db");
const httpStatus = require("http-status");
const APIError = require("../helpers/APIError");
const auth = require("../helpers/auth");

async function approve_quotation(req, res, next) {
    try {
        const { quotation_id, approver_id, remarks } = req.body;

        const result = await pgClient.query(
            "SELECT * FROM approve_quotation($1, $2, $3)",
            [quotation_id, approver_id, remarks]
        );

        res.status(200).json({
            success: true,
            data: result.rows[0],
        });

    } catch (error) {
        next(error);
    }
}

async function reject_quotation(req, res, next) {
    try {
        const { quotation_id, approver_id, remarks } = req.body;

        const result = await pgClient.query(
            "SELECT * FROM reject_quotation($1, $2, $3)",
            [quotation_id, approver_id, remarks]
        );

        res.status(200).json({
            success: true,
            data: result.rows[0],
        });

    } catch (error) {
        next(error);
    }
}

async function get_approval_history(req, res, next) {
    try {
        const { quotation_id } = req.body;

        const result = await pgClient.query(
            "SELECT * FROM get_approval_history($1)",
            [quotation_id]
        );

        res.status(200).json({
            success: true,
            data: result.rows,
        });
    } catch (error) {

        next(error);
    }
}

module.exports = { approve_quotation, reject_quotation, get_approval_history };