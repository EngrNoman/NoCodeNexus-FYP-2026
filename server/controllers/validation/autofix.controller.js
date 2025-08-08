const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
// const FileModel = require('../models/File');
const File = require('../../models/File'); // ✅ Correct path & capitalization

exports.autoFixAndRunSummary = async (req, res) => {
  try {
    const latestFile = await File.findOne({ user: req.user.id, status: 'uploaded' })
      .sort({ uploadDate: -1 });

    if (!latestFile) {
      return res.status(400).json({ success: false, message: 'No file to auto-fix' });
    }

    const fix = spawn('python', ['python/validation/auto_validate.py', latestFile.path]);
    let fixData = '';
    fix.stdout.on('data', chunk => { fixData += chunk.toString(); });
    fix.stderr.on('data', err => console.error('Auto-fix error:', err.toString()));

    fix.on('close', () => {
      const py = spawn('python3', ['python/summary_dataset.py', latestFile.path]);
      let data = '';
      py.stdout.on('data', chunk => { data += chunk.toString(); });
      py.stderr.on('data', err => console.error('Summary error:', err.toString()));

      py.on('close', async () => {
        const summary = JSON.parse(data);
        latestFile.status = 'processed';
        latestFile.isAutoFixed = true;
        latestFile.summary = summary;
        await latestFile.save();
        res.json({ success: true, summary });
      });
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Auto-fix failed' });
  }
};
