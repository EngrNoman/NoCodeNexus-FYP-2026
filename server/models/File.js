const mongoose = require('mongoose');

const fileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  filename: {
    type: String,
    required: true
  },
  mimetype: String,
  size: Number,
  path: String,
  status: {
    type: String,
    enum: ['uploaded', 'validated', 'processed'],
    default: 'uploaded'
  },
  summary: {
    type: Object // Will contain summary_dataset result
  },
  isAutoFixed: {
    type: Boolean,
    default: false
  },
  uploadDate: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('File', fileSchema);
