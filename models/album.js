const mongoose = require('mongoose')

const AlbumSchema = new mongoose.Schema({
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    description: { type: String },
    photos: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Photo' }],
    sharedWith: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    createdAt: { type: Date, default: Date.now }
  });
  
  module.exports = mongoose.model('Album', AlbumSchema);
  