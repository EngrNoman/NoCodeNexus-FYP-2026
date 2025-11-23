// routes/dataRoutes.js
const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const dtypeCtrl = require("../controllers/data_cleaning/dataTypeController");
const { updateDateFormat } = require("../controllers/data_cleaning/updateDateController");


router.post("/update-date-format", updateDateFormat);

router.post("/update-dtype", auth, dtypeCtrl.updateDtype);

module.exports = router;
