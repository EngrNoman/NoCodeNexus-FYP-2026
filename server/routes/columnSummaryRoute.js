const express = require("express");
const router = express.Router();
const dataValidationController = require("../controllers/data_cleaning/columnValidation.controller");

// Route: POST /api/data/summary
// Body: { file_id: String, column_name: String }
router.post("/column-summary", dataValidationController.columnSummary);

module.exports = router;
