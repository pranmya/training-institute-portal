const mongoose = require('mongoose');

// Minimal Course model for population only
const CourseSchema = new mongoose.Schema({
    name: String,
    description: String,
}, { timestamps: false });

module.exports = mongoose.model('Course', CourseSchema);


