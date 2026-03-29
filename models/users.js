const mongoose = require('mongoose');
require('dotenv').config();

const userSchema = new mongoose.Schema({ 
    name: { type: String, required: true },
    userEmail: { type: String, required: true, unique: true },
    userPassword: { type: String, required: true }, // store hashed password
    profilePhoto: { type: mongoose.Schema.Types.ObjectId, ref: 'File'},
    confirmCode: { type: String, required: true },
    createdAt: { type: Date, default: Date.now } 
});

const User = mongoose.model('User', userSchema);
exports.User = User;