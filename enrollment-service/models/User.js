const mongoose = require('mongoose');

// Minimal User model for population only
const UserSchema = new mongoose.Schema({
    name: String,
    email: String,
}, { timestamps: false });

module.exports = mongoose.model('User', UserSchema);


