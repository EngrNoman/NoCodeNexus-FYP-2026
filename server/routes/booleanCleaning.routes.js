const express = require("express");
const router = express.Router();
const { cleanBoolean } = require("../controllers/data_cleaning/booleanCleaning.controller");

router.post("/boolean", cleanBoolean);

module.exports = router;
