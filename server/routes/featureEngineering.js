const express = require("express");
const router = express.Router();
const auth = require('../middleware/auth');

const { runFeatureEngineering } = require("../controllers/featureEngineeringController");

router.post("/",auth, runFeatureEngineering);

module.exports = router;
