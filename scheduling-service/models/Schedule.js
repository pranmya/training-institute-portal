const mongoose = require('mongoose');

const ScheduleSchema = new mongoose.Schema({
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course', // Reference to the course this schedule belongs to
        required: true,
    },
    batchName: {
        type: String,
        required: true, // e.g., "Weekday Morning Batch"
    },
    dayOfWeek: {
        type: String,
        required: true,
        enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    },
    startTime: {
        type: String, // e.g., "10:00"
        required: true,
    },
    endTime: {
        type: String, // e.g., "11:30"
        required: true,
    },
    instructor: {
        type: String,
        required: false, // Optional: The instructor for this batch
    },
}, {
    timestamps: true,
});

module.exports = mongoose.model('Schedule', ScheduleSchema);