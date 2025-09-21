const File = require('../../models/File');
const { spawn } = require('child_process');
const path = require('path');

exports.getPreview = async (req, res) => {
  try {
    const fileId = req.params.fileId; // ✅ params se lo

    let file;
    if (fileId) {
      file = await File.findOne({ _id: fileId, userId: req.user.id });
    } else {
      file = await File.findOne({ userId: req.user.id })
        .sort({ createdAt: -1 });
    }

    if (!file) {
      return res.status(400).json({
        success: false,
        message: 'No file found. Please upload one first.'
      });
    }

    // ✅ Absolute path for Python
    const absolutePath = path.resolve(file.filePath);

    const py = spawn('python', [
      'python/preview/preview_dataset.py',
      absolutePath
    ]);

    let data = '';
    py.stdout.on('data', chunk => { data += chunk.toString(); });
    py.stderr.on('data', err => console.error('Preview error:', err.toString()));

    py.on('close', async () => {
      try {
        const preview = JSON.parse(data);
        res.json({
          success: true,
          fileId: file._id,
          filename: file.originalName,
          preview
        });
      } catch (err) {
        console.error("Preview parse error:", err);
        res.status(500).json({ success: false, message: 'Preview failed' });
      }
    });

  } catch (err) {
    console.error("Preview controller error:", err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
