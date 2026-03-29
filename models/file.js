const mongoose = require('mongoose')

const fileSchema = new mongoose.Schema({
    filename: { type: String },
    fileUniqueName: { type: String },
    contentType: { type: String },
    data: { type: Buffer } // Store binary data
  });
  const File = mongoose.model('File', fileSchema);

  
  exports.File = File