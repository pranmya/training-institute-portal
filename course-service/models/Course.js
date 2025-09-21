const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
       // unique: true,
    },
    description: {
        type: String,
        required: true,
    },
    // Yeh field uss course se jude saare modules ki ID save karega
    modules: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Module',
    }],
}, {
    timestamps: true,
});

module.exports = mongoose.model('Course', CourseSchema);