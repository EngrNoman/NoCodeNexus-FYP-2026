const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const auth = require('../middleware/auth');





const { handleAutoDatatypes, handleManualDatatypes } = require("../controllers/datatype.controller");
const { getColumnNames } = require("../controllers/column.controller");

const validateCtrl = require('../controllers/validate.controller');
const summaryCtrl = require('../controllers/summary.controller');
const autofixCtrl = require('../controllers/autofix.controller');




router.post('/validate', auth, upload.single('file'), validateCtrl.validateFile);
router.post('/summary', auth, summaryCtrl.runSummary);
router.post('/autofix-summary', auth, autofixCtrl.autoFixAndRunSummary);
router.post("/datatype/auto", auth, handleAutoDatatypes);
router.post("/datatype/manual", auth, handleManualDatatypes);
router.get('/columns', auth, getColumnNames);



module.exports = router;
