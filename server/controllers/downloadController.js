// controllers/download.controller.js
const path = require("path");
const fs = require("fs");
const FileModel = require("../models/File");

exports.downloadFile = async (req, res) => {
  try {
    const { file_id } = req.body;

    // 1️⃣ Validate required field
    if (!file_id) {
      return res.status(400).json({
        success: false,
        message: "file_id is required"
      });
    }

    // 2️⃣ Find file in DB
    const fileRecord = await FileModel.findById(file_id);
    if (!fileRecord) {
      return res.status(404).json({
        success: false,
        message: "File not found for given file_id"
      });
    }

    // 3️⃣ Build full file path
    const filePath = path.join(__dirname, "..", "uploads", fileRecord.storedName);

    // 4️⃣ Check if file exists
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        message: "File not found on server"
      });
    }

    // 5️⃣ Send file for download
    return res.download(filePath, fileRecord.originalName); // originalName DB me save ho

  } catch (err) {
    console.error("Download File Error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.error || err.toString()
    });
  }
};
