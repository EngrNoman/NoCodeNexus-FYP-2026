const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const auth = require('../middleware/auth');



const validateCtrl = require('../controllers/validation/validate.controller');
const summaryCtrl = require('../controllers/summary/summary.controller');
const autofixCtrl = require('../controllers/validation/autofix.controller');




router.post('/validate', auth, upload.single('file'), validateCtrl.validateFile);
router.post('/summary', auth, summaryCtrl.runSummary);
router.post('/autofix-summary', auth, autofixCtrl.autoFixAndRunSummary);



module.exports = router;
