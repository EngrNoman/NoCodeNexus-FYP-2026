const express = require("express");
const router = express.Router();
const { generateSummary } = require("../controllers/summary.controller");

router.get("/summary", generateSummary);

module.exports = router;