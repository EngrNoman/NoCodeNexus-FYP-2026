// controllers/booleanCleaning.controller.js
const path = require("path");
const runPython = require("../../utils/runPython");
const FileModel = require("../../models/File");

exports.cleanBoolean = async (req, res) => {
  try {
    const { file_id, column_name, operation, sub_operation, params } = req.body;

    // 1️⃣ Validate required fields
    if (!file_id || !column_name || !operation) {
      return res.status(400).json({
        success: false,
        message: "file_id, column_name & operation are required"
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

    // 3️⃣ Full file path
    const filePath = path.join(__dirname, "../..", "uploads", fileRecord.storedName);

    console.log(filePath, column_name, operation, sub_operation, params);

    // 4️⃣ Call Python script
    const response = await runPython(
      path.join(__dirname, "../..", "python/dataCleaning", "boolean_cleaning.py"),
      {
        file_path: filePath,
        column_name,
        operation,
        sub_operation,
        params
      }
    );

    // 5️⃣ Return response
    return res.json(response);

  } catch (err) {
    console.error("Boolean cleaning error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.error || err.toString()
    });
  }
};
