const express = require("express");
const router = express.Router();
const { cleanNumeric } = require("../controllers/data_cleaning/numericCleaningController");

router.post("/numeric", cleanNumeric);

module.exports = router;
