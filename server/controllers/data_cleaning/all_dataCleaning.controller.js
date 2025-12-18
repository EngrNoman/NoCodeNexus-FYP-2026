const path = require("path");
const runPython = require("../../utils/runPython");
const FileModel = require("../../models/File");

exports.applyDatasetOperation = async (req, res) => {
  try {
    const { file_id, operation } = req.body;

    // Validate input
    if (!file_id || !operation) {
      return res.status(400).json({
        success: false,
        message: "file_id and operation are required"
      });
    }

    // Find file in DB
    const fileRecord = await FileModel.findById(file_id);
    if (!fileRecord) {
      return res.status(404).json({
        success: false,
        message: "File not found for given file_id"
      });
    }

    const filePath = path.join(__dirname, "../..", "uploads", fileRecord.storedName);

    // Call Python script
    const response = await runPython(
      path.join(__dirname, "../..", "python/dataCleaning", "all_dataset_operations.py"),
      {
        file_path: filePath,
        operation
      }
    );

    return res.json(response);

  } catch (err) {
    console.error("Dataset Operation Error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.error || err.toString()
    });
  }
};
