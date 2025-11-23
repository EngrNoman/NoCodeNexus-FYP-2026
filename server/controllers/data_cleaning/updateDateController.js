const File = require("../../models/File");
const { spawn } = require("child_process");
const path = require("path");

exports.updateDateFormat = async (req, res) => {
  try {
    const { file_id, column_types } = req.body; // column_types = [{ column, format }]

    if (!file_id || !column_types) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // 🔹 Step 1: Find file path from DB
    const file = await File.findById(file_id);
    if (!file) return res.status(404).json({ message: "File not found" });

    const filePath = path.join(__dirname, "../../", file.filePath);

    // 🔹 Step 2: Spawn Python process
    const pythonProcess = spawn("python", [
      path.join(__dirname, "../../python/dataCleaning/update_date_format.py"),
      filePath,
      JSON.stringify(column_types),
    ]);

    let result = "";
    let error = "";

    // Capture Python stdout
    pythonProcess.stdout.on("data", (data) => {
      const str = data.toString();
      console.log("Python STDOUT:", str);
      result += str;
    });

    // Capture Python stderr
    pythonProcess.stderr.on("data", (data) => {
      const str = data.toString();
      console.error("Python STDERR:", str);
      error += str;
    });

    // On Python process exit
    pythonProcess.on("close", (code) => {
      console.log("Python process exited with code:", code);

      if (code !== 0) {
        return res.status(500).json({
          message: "Python script error",
          error: error || result, // return stderr first, or stdout if empty
        });
      }

      try {
        const parsed = JSON.parse(result);

        // If Python returned an error JSON
        if (parsed.error) {
          return res.status(400).json({ message: parsed.error });
        }

        res.json({
          message: "Date format updated successfully",
          data: parsed,
        });
      } catch (e) {
        console.error("❌ JSON Parse Error:", e);
        res.status(500).json({
          message: "Invalid JSON from Python",
          raw: result,
          parseError: e.message,
        });
      }
    });
  } catch (error) {
    console.error("❌ Controller Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
