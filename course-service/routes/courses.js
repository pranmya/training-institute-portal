const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const Module = require('../models/Module');

// @route   POST /api/courses
// @desc    Create a new course
router.post('/', async (req, res) => {
    // ... your existing code for this route ...
    const { name, description } = req.body;
    try {
        if (!name || !description) {
            return res.status(400).json({ msg: 'name and description are required' });
        }

        const newCourse = new Course({ name, description });
        const course = await newCourse.save();
        res.status(201).json(course);
    } catch (err) {
        if (err && (err.code === 11000 || err.name === 'MongoServerError')) {
            return res.status(409).json({ msg: 'Course name already exists', field: 'name' });
        }
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET /api/courses
// @desc    Get all courses with their modules
router.get('/', async (req, res) => {
    // ... your existing code for this route ...
    try {
        const courses = await Course.find().populate('modules');
        res.json(courses);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// ==========================================================
// >> ADD THE MISSING CODE HERE <<
// @route   GET /api/courses/:courseId
// @desc    Get a single course by ID
router.get('/:courseId', async (req, res) => {
    try {
        const course = await Course.findById(req.params.courseId).populate('modules');
        if (!course) {
            return res.status(404).json({ msg: 'Course not found' });
        }
        res.json(course);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
// ==========================================================


// @route   POST /api/courses/:courseId/modules
// @desc    Add a module to a specific course
router.post('/:courseId/modules', async (req, res) => {
    // ... your existing code for this route ...
    const { name, description } = req.body;
    const { courseId } = req.params;

    try {
        // Step 1: Find the parent course first to ensure it exists
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({ msg: 'Course not found' });
        }

        // Step 2: If course exists, create the new module
        const newModule = new Module({
            name,
            description,
            course: courseId, // Link module to the course
        });
        const module = await newModule.save();

        // Step 3: Add the new module's ID to the course's modules array and save
        course.modules.push(module._id);
        await course.save();

        res.status(201).json(module);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET /api/courses/:courseId/modules
// @desc    Get all modules for a specific course
router.get('/:courseId/modules', async (req, res) => {
    // ... your existing code for this route ...
    try {
        const course = await Course.findById(req.params.courseId).populate('modules');
        if (!course) {
            return res.status(404).json({ msg: 'Course not found' });
        }
        res.json(course.modules);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


module.exports = router;