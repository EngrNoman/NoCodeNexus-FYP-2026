const express = require("express");
const router = express.Router();
const { featureEngineering } = require("../controllers/featureEngineering.controller");

router.post("/feature-engineering", featureEngineering);

module.exports = router;
