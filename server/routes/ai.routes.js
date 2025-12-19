const express = require("express");
const router = express.Router();
const { getAIRecommendations } = require("../controllers/ai.controller");

// POST /api/ai/recommend
router.post("/recommend", getAIRecommendations);

module.exports = router;
