// routes/dateCleaning.routes.js
const router = require("express").Router();
const { cleanDate } = require("../controllers/data_cleaning/dateCleaning.controller");

router.post("/date", cleanDate);

module.exports = router;
