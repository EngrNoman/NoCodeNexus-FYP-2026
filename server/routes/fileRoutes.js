const express = require("express");
const router = express.Router();
const { uploadFile, processFile } = require("../controllers/fileController");
const auth = require("../middleware/authMiddleware");
const upload = require("../middleware/fileFilter");

// ✅ Upload must be authenticated, CSV/Excel only, max 100MB
router.post("/upload", auth, upload.single("dataset"), uploadFile);

// ✅ Processing also needs to be authenticated
router.post("/process", auth, processFile);

module.exports = router;
