const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const dataTypeCtrl = require('../controllers/data_cleaning/dataTypeController');

// ✅ POST request → Update column datatypes manually
router.post('/update-dtypes', auth, dataTypeCtrl.updateColumnTypes);

module.exports = router;
