const { spawn } = require('child_process');
const path = require('path');

exports.updateColumnTypes = async (req, res) => {
  try {
    const { filePath, columnTypes } = req.body;
    // filePath: './uploads/data.csv'
    // columnTypes: [{ column: 'Age', dtype: 'int' }, { column: 'Date', dtype: 'datetime' }]

    if (!filePath || !columnTypes) {
      return res.status(400).json({ message: 'filePath and columnTypes are required' });
    }

    const scriptPath = path.join(__dirname, '../../python/dataCleaning/update_dtypes.py');

    const python = spawn('python', [scriptPath, filePath, JSON.stringify(columnTypes)]);

    let output = '';
    let errorOutput = '';

    python.stdout.on('data', (data) => {
      output += data.toString();
    });

    python.stderr.on('data', (data) => {
      errorOutput += data.toString();
    });

    python.on('close', (code) => {
      if (code !== 0) {
        return res.status(500).json({ message: 'Python script error', error: errorOutput });
      }

      res.status(200).json({
        message: 'Data types updated successfully',
        filePath: filePath
      });
    });
  } catch (err) {
    console.error('Error in updateColumnTypes:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
