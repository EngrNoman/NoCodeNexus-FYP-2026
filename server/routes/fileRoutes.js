const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const upload = require("../middleware/upload");
const fileCtrl = require("../controllers/fileController");

// 📌 Upload File
router.post("/upload", auth, upload.single("file"), fileCtrl.uploadFile);

// 📌 Get Recent Files
router.get("/recent", auth, fileCtrl.getRecentFiles);

router.delete("/:id", fileCtrl.deleteFile);

module.exports = router;
