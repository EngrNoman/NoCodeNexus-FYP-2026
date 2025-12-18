const express = require("express");
const router = express.Router();
const dataCleaningController = require("../controllers/data_cleaning/all_dataCleaning.controller");

// POST body: { file_id: String, operation: String }
router.post("/complete-data-clean", dataCleaningController.applyDatasetOperation);

module.exports = router;
