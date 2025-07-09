const express = require("express");
const router = express.Router();
const multer = require("multer");
const { uploadFile, processFile } = require("../controllers/fileController");
const auth = require("../middleware/authMiddleware");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

router.post("/upload", auth, upload.single("dataset"), uploadFile);
router.post("/process", auth, processFile);

module.exports = router;
