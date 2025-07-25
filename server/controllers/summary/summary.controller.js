const File = require('../../models/File'); // ✅ Correct path & capitalization
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
// const FileModel = require('../../models/File');
exports.runSummary = async (req, res) => {
  try {
    const latestFile = await File.findOne({ user: req.user.id, status: 'validated' })
      .sort({ uploadDate: -1 });

    if (!latestFile) {
      return res.status(400).json({ success: false, message: 'No validated file found' });
    }

    const py = spawn('python', ['python/summary/summary_dataset.py', latestFile.path]);

    let data = '';
    py.stdout.on('data', chunk => { data += chunk.toString(); });
    py.stderr.on('data', err => console.error('Summary error:', err.toString()));

    py.on('close', async () => {
      const summary = JSON.parse(data);
      latestFile.status = 'processed';
      latestFile.summary = summary;
      await latestFile.save();
      res.json({ success: true, summary });
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Summary failed' });
  }
};
