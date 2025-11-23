// controllers/numericCleaning.controller.js
const path = require("path");
const runPython = require("../../utils/runPython");
const FileModel = require("../../models/File");  // Your DB model for uploaded files

exports.cleanNumeric = async (req, res) => {
  try {
    const { file_id, column_name, operation, sub_operation, params } = req.body;

    // ✅ Validate input
    if (!file_id || !column_name || !operation) {
      return res.status(400).json({
        success: false,
        message: "file_id, column_name & operation are required"
      });
    }

    // 1️⃣ Find the file record from DB
    const fileRecord = await FileModel.findById(file_id);

    if (!fileRecord) {
      return res.status(404).json({
        success: false,
        message: "File not found for given file_id"
      });
    }

    // 2️⃣ Extract the real stored filename
    const fileName = fileRecord.storedName;  // Make sure this field exists in DB

    // 3️⃣ Build full absolute path
    const filePath = path.join(__dirname, "../..", "uploads", fileName);

    // 4️⃣ Call Python script
    const response = await runPython(
      path.join(__dirname, "../..", "python/dataCleaning", "numeric_cleaning.py"),
      {
        csv_path: filePath,
        column_name,
        operation,
        sub_operation,
        params
      }
    );

    // 5️⃣ Return Python response to frontend
    return res.json(response);

  } catch (err) {
    console.error("Numeric cleaning error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.error || err
    });
  }
};
