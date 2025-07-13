const { runPython } = require("../utils/runPython");
const path = require("path");
const File = require('../models/File');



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


exports.uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const newFile = await File.create({
      user: req.user.id,                    // From auth middleware
      filename: req.file.filename,
      mimetype: req.file.mimetype,
      size: req.file.size,
      path: req.file.path
    });

    res.status(201).json({
      message: 'File uploaded and metadata saved ✅',
      file: newFile
    });
  } catch (err) {
    console.error('Upload error:', err.message);
    res.status(500).json({ message: 'Server error during file upload' });
  }
};