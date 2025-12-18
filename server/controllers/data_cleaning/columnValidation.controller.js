const path = require("path");
const runPython = require("../../utils/runPython");
const FileModel = require("../../models/File");

exports.columnSummary = async (req, res) => {
  try {
    const { file_id, column_name } = req.body;

    // 1️⃣ Validate required fields
    if (!file_id || !column_name) {
      return res.status(400).json({
        success: false,
        message: "file_id and column_name are required"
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
    const filePath = path.join(__dirname, "../..", "uploads", fileRecord.storedName);

    console.log("Running column summary for:", filePath, column_name);

    // 4️⃣ Run Python script
    const response = await runPython(
      path.join(__dirname, "../..", "python/dataCleaning", "column_summary.py"),
      {
        file_path: filePath,
        column_name
      }
    );

    // 5️⃣ Return JSON response
    return res.json(response);

  } catch (err) {
    console.error("Column Summary Error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.error || err.toString()
    });
  }
};
