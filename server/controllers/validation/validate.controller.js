const File = require('../../models/File');
const { spawn } = require('child_process');

exports.validateFile = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }

  try {

    const filePath = req.file.path;

    // Save file metadata
    const savedFile = await File.create({
      user: req.user.id,
      filename: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
      path: filePath,
      status: 'uploaded'
    });

    const py = spawn('python', ['python/validation/validate_dataset.py', filePath]);

    let data = '';
    py.stdout.on('data', chunk => { data += chunk.toString(); });
    py.stderr.on('data', err => console.error('Validation error:', err.toString()));

    py.on('close', async () => {
      const result = JSON.parse(data);
      if (result.success) {
        savedFile.status = 'validated';
        await savedFile.save();
      }
      return res.json(result);
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Validation failed' });
  }
};
