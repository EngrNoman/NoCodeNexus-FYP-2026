const express = require("express");
const router = express.Router();
const {
    cleanCategorical
} = require("../controllers/data_cleaning/categoricalCleaning.controller");

router.post("/categorical", cleanCategorical);

module.exports = router;
