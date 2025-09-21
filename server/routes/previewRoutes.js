const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

const previewCtrl = require('../controllers/preview/previewController');

// ✅ GET request → fileId params
router.get('/preview/:fileId', auth, previewCtrl.getPreview);

module.exports = router;
