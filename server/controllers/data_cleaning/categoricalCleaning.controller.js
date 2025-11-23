// controllers/categoricalCleaning.controller.js
const path = require("path");
const runPython = require("../../utils/runPython");
const FileModel = require("../../models/File");

exports.cleanCategorical = async (req, res) => {
  try {
    const { file_id, column_name, operation,sub_operation, params } = req.body;

    // 1️⃣ Validate required fields
    if (!file_id || !column_name || !operation) {
      return res.status(400).json({
        success: false,
        message: "file_id, column_name & operation are required"
      });
    }

    // 2️⃣ Find file in database
    const fileRecord = await FileModel.findById(file_id);

    if (!fileRecord) {
      return res.status(404).json({
        success: false,
        message: "File not found for given file_id"
      });
    }

    // 3️⃣ Extract stored file name
    const fileName = fileRecord.storedName;

    // 4️⃣ Full physical file path
    const filePath = path.join(__dirname, "../..", "uploads", fileName);
    console.log(filePath , column_name,operation,sub_operation, params);
    // 5️⃣ Run Python script
    const response = await runPython(
      path.join(__dirname, "../..", "python/dataCleaning", "categorical_cleaning.py"),
      {
        file_path: filePath,
        column_name,
        operation,
        sub_operation,
        params
      }
    );

    // 6️⃣ Return Python response back
    return res.json(response);

  } catch (err) {
    console.error("Categorical cleaning error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.error || err.toString()
    });
  }
};
