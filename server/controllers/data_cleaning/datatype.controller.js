const { spawn } = require("child_process");
const File = require("../../models/File");

exports.handleAutoDatatypes = async (req, res) => {
  try {
    const userId = req.user.id;
    const fileRecord = await File.findOne({ user: userId }).sort({ uploadDate: -1 });

    if (!fileRecord) {
      return res.status(400).json({ success: false, message: "No uploaded file found." });
    }

    const py = spawn("python", ["python/dataCleaning/handle_datatypes_auto.py", fileRecord.path]);

    let output = "";
    py.stdout.on("data", (data) => (output += data.toString()));
    py.stderr.on("data", (err) => console.error("PY ERROR:", err.toString()));

    py.on("close", () => {
      try {
        const result = JSON.parse(output);
        res.json(result);
      } catch (err) {
        res.status(500).json({ success: false, message: "Error parsing Python response" });
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.handleManualDatatypes = async (req, res) => {
  try {
    const userId = req.user.id;
    const fileRecord = await File.findOne({ user: userId }).sort({ uploadDate: -1 });

    if (!fileRecord) {
      return res.status(400).json({ success: false, message: "No uploaded file found." });
    }

    const { columns } = req.body; // expected format: [{ column: "age", dtype: "int" }, ...]

    const py = spawn("python", ["python/dataCleaning/handle_datatypes_manual.py", fileRecord.path, JSON.stringify(columns)]);

    let output = "";
    py.stdout.on("data", (data) => (output += data.toString()));
    py.stderr.on("data", (err) => console.error("PY ERROR:", err.toString()));

    py.on("close", () => {
      try {
        const result = JSON.parse(output);
        res.json(result);
      } catch (err) {
        res.status(500).json({ success: false, message: "Error parsing Python response" });
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
