const File = require("../../models/File");
const { spawn } = require("child_process");
const path = require("path");

exports.updateDtype = async (req, res) => {
  try {
    const { file_id, column_types } = req.body; // 👈 frontend sends array of {column, dtype}
    console.log("🔹 Received updateDtype request:", { file_id, column_types });

    if (!file_id || !column_types) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // 🔸 Step 1: Find file path from DB
    const file = await File.findById(file_id);
    if (!file) return res.status(404).json({ message: "File not found" });

    const filePath = path.join(__dirname, "../../", file.filePath);

    // 🔸 Step 2: Run Python script (pass JSON string safely)
    const pythonProcess = spawn("python", [
      "python/dataCleaning/update_dtypes.py",
      filePath,
      JSON.stringify(column_types),
    ]);

    let result = "";
    let error = "";

    pythonProcess.stdout.on("data", (data) => {
      result += data.toString();
    });

    pythonProcess.stderr.on("data", (data) => {
      error += data.toString();
    });

    pythonProcess.on("close", (code) => {
      if (code !== 0) {
        console.error("❌ Python Error:", error);
        return res.status(500).json({ message: "Python script error", error });
      }

      try {
        const parsed = JSON.parse(result);
        res.json({
          message: "Datatype updated successfully",
          data: parsed,
        });
      } catch (e) {
        console.error("❌ JSON Parse Error:", e);
        res.status(500).json({ message: "Invalid JSON from Python", raw: result });
      }
    });
  } catch (error) {
    console.error("❌ Controller Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
