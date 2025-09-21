const File = require("../models/File");
const path = require("path");

// 📌 Upload File
const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const newFile = new File({
      userId: req.user.id, // ✅ Fix: userId field
      originalName: req.file.originalname,
      storedName: req.file.filename,
      filePath: req.file.path,
      fileType: path.extname(req.file.originalname).toLowerCase(),
    });

    await newFile.save();

    res.status(200).json({
      message: "File uploaded successfully",
      file: newFile, // ✅ frontend will use file._id
    });
  } catch (error) {
    console.error("❌ Upload error:", error);
    res.status(500).json({ error: "File upload failed" });
  }
};

// 📌 Get Recent Files
const getRecentFiles = async (req, res) => {
  try {
    const files = await File.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({ files });
  } catch (err) {
    console.error("❌ Recent files error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};

module.exports = {
  uploadFile,
  getRecentFiles,
};
