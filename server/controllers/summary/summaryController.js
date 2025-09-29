const File = require('../../models/File');
const { spawn } = require('child_process');
const path = require('path');

const getDataSummary = async (req, res) => {
  try {
    const { fileId } = req.params;
    const file = await File.findById(fileId);
    if (!file) return res.status(404).json({ error: 'File not found' });

    const filePath = path.resolve(file.filePath);

    const python = spawn('python', ['python/summary/summary_generator.py', filePath]);

    let data = '';
    python.stdout.on('data', (chunk) => { data += chunk.toString(); });

    python.stderr.on('data', (err) => {
      console.error(`Python Error: ${err}`);
    });

    python.on('close', () => {
      try {
        res.json(JSON.parse(data));
      } catch (e) {
        res.status(500).json({ error: 'Invalid response from Python script' });
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getDataSummary };
