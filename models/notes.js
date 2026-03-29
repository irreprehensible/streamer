const mongoose = require('mongoose')

const notesSchema = new mongoose.Schema({
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String },
    content: { type: String },
    tags: { type: Array },
    color: { type: String },
    pinned: { type: Boolean },
    archived: { type: Boolean },
    updatedAt: { type: Date, default: Date.now() }
  });
  const Note = mongoose.model('Note', notesSchema);
  exports.Note = Note