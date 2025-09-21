const mongoose = require('mongoose');

const ModuleSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    // Yeh field batayega ki yeh module kaun se course ka hissa hai
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true,
    },
}, {
    timestamps: true,
});

module.exports = mongoose.model('Module', ModuleSchema);