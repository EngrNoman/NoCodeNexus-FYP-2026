const path = require("path");
const fs = require("fs");
const FileModel = require("../models/File");
const runPython = require("../utils/runPython");

exports.getAIRecommendations = async (req, res) => {
  try {
    const { file_id } = req.body;
    if (!file_id) return res.status(400).json({ success: false, message: "file_id is required" });

    const fileRecord = await FileModel.findById(file_id);
    if (!fileRecord) return res.status(404).json({ success: false, message: "File not found" });

    const filePath = path.join(__dirname, "..", "uploads", fileRecord.storedName);
    if (!fs.existsSync(filePath)) return res.status(404).json({ success: false, message: "File not found on server" });

    // Run Python AI module
    const response = await runPython(
      path.join(__dirname, "..", "python", "ai_module.py"),
      { file_path: filePath }
    );

    return res.json({ success: true, data: response });

  } catch (err) {
    console.error("AI Recommendation Error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.toString()
    });
  }
};
