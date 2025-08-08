// controllers/column.controller.js
const fs = require('fs');
const path = require('path');
const csv = require('csv-parser'); // install this npm package
const File = require('../../models/File');


exports.getColumnNames = async (req, res) => {
  try {
    const userId = req.user.id;
    const file = await File.findOne({ user: userId }).sort({ uploadDate: -1 });
    if (!file) return res.status(404).json({ success: false, message: 'File not found' });

    const filePath = path.join(__dirname, '../..', file.path);
    const columns = [];

    fs.createReadStream(filePath)
      .pipe(csv())
      .on('headers', (headers) => {
        return res.status(200).json({ success: true, columns: headers });
      });
  } catch (err) {
    console.error('Error fetching column names:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
