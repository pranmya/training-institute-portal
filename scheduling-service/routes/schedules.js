const express = require('express');
const router = express.Router();
const Schedule = require('../models/Schedule');

// @route   POST /api/schedules
// @desc    Create a new schedule for a course
router.post('/', async (req, res) => {
    const { courseId, batchName, dayOfWeek, startTime, endTime, instructor } = req.body;

    try {
        // Basic validation
        if (!courseId || !batchName || !dayOfWeek || !startTime || !endTime) {
            return res.status(400).json({ msg: 'Please provide all required fields' });
        }

        const newSchedule = new Schedule({
            courseId,
            batchName,
            dayOfWeek,
            startTime,
            endTime,
            instructor,
        });

        const schedule = await newSchedule.save();
        res.status(201).json(schedule);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET /api/schedules/course/:courseId
// @desc    Get all schedules for a specific course
router.get('/course/:courseId', async (req, res) => {
    try {
        const schedules = await Schedule.find({ courseId: req.params.courseId });
        if (!schedules) {
            return res.status(404).json({ msg: 'No schedules found for this course' });
        }
        res.json(schedules);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;