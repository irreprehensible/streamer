const mongoose = require('mongoose')

const PhotoSchema = new mongoose.Schema({
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    album: { type: mongoose.Schema.Types.ObjectId, ref: 'Album' },
    file: { type: mongoose.Schema.Types.ObjectId, ref: 'File', required: true },
    url: { type: String }, // storage link (e.g., S3, GCP bucket)
    thumbnailUrl: { type: String }, // optional thumbnail
    title: { type: String },
    description: { type: String, default:'' },
    tags: [{ type: String }], // e.g., "beach", "family"
    metadata: {
      cameraModel: { type: String },
      focalLength: { type: String },
      aperture: { type: String },
      iso: { type: Number },
      location: {
        lat: { type: Number },
        lng: { type: Number }
      },
      takenAt: { type: Date }
    },
    sharedWith: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], // permissions
    createdAt: { type: Date, default: Date.now }
  });
  
  const Photo = mongoose.model('Photo', PhotoSchema);
  exports.Photo = Photo;