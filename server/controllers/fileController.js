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



const deleteFile = async (req, res) => {
  try {
    const { id } = req.params;
    const file = await File.findById(id);

    if (!file) {
      return res.status(404).json({ success: false, message: "File not found" });
    }

    await File.findByIdAndDelete(id);

    res.json({ success: true, message: "File deleted successfully" });
  } catch (error) {
    console.error("Error deleting file:", error);
    res.status(500).json({ success: false, message: "Server error while deleting file" });
  }
};


module.exports = {
  uploadFile,
  getRecentFiles,
  deleteFile,
};
