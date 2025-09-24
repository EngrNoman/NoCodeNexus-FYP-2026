const File = require('../../models/File');
const { spawn } = require('child_process');
const path = require('path');

exports.getPreview = async (req, res) => {
  try {
    const fileId = req.params.fileId;

    let file;
    if (fileId) {
      file = await File.findOne({ _id: fileId, userId: req.user.id });
    } else {
      file = await File.findOne({ userId: req.user.id }).sort({ createdAt: -1 });
    }

    if (!file) {
      return res.status(400).json({
        success: false,
        message: 'No file found. Please upload one first.'
      });
    }

    console.log('File found:', file.originalName);
    const absolutePath = path.resolve(file.filePath);
    console.log('Absolute path:', absolutePath);

    const py = spawn('python', [
      path.join(__dirname, '..', '..', 'python', 'preview', 'preview_dataset.py'),
      absolutePath
    ]);

    let data = '';
    let errorData = ''; // Store stderr output

    py.stdout.on('data', chunk => {
      data += chunk.toString();
    });

    py.stderr.on('data', chunk => {
      errorData += chunk.toString();
    });

    py.on('close', code => {
      if (code !== 0) {
        console.error('Python script exited with error code:', code);
        console.error('Python stderr:', errorData); // Log any Python errors
        return res.status(500).json({ success: false, message: 'Python script failed to run.' });
      }

      try {
        const preview = JSON.parse(data);

        if (preview.error) {
          return res.status(500).json({ success: false, message: preview.error });
        }

        res.json({
          success: true,
          fileId: file._id,
          filename: file.originalName,
          preview
        });
      } catch (err) {
        // This catch block is the key to debugging your problem.
        console.error("Preview parse error:", err.message);
        console.error("Received data from Python script:", data); // Log the malformed string
        console.error("Any Python stderr output:", errorData);
        res.status(500).json({ success: false, message: 'Failed to parse preview data. Check server logs.' });
      }
    });

  } catch (err) {
    console.error("Preview controller error:", err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};