const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { getDataSummary } = require("../controllers/summary/summaryController");

// ✅ GET request with fileId
router.get("/summary/:fileId",auth, getDataSummary);

module.exports = router;
