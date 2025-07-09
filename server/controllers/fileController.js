const { runPython } = require("../utils/runPython");
const path = require("path");

exports.uploadFile = (req, res) => {
  const file = req.file;
  if (!file) return res.status(400).json({ message: "No file uploaded" });
  res.status(200).json({ filePath: file.path });
};

exports.processFile = async (req, res) => {
  const { filePath, action } = req.body;
  const script = action === "clean" ? "clean_data.py" : "pca.py";
  const input = path.resolve(filePath);

  try {
    const output = await runPython(script, input);
    res.status(200).json({ result: output });
  } catch (err) {
    res.status(500).json({ message: "Error processing file", error: err.message });
  }
};
