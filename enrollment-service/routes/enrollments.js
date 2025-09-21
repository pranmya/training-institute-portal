const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Enrollment = require('../models/Enrollment');

// @route   POST /api/enrollments
// @desc    Enroll a student in a course
router.post('/', async (req, res) => {
    const { studentId, courseId } = req.body;
    
    try {
        if (!studentId || !courseId) {
            return res.status(400).json({ msg: 'studentId and courseId are required' });
        }

        // Validate ObjectId format
        if (!mongoose.Types.ObjectId.isValid(studentId)) {
            return res.status(400).json({ msg: 'Invalid studentId format' });
        }
        if (!mongoose.Types.ObjectId.isValid(courseId)) {
            return res.status(400).json({ msg: 'Invalid courseId format' });
        }

        const enrollment = new Enrollment({ studentId, courseId });
        await enrollment.save();
        res.status(201).json(enrollment);
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({ msg: 'Student already enrolled in this course' });
        }
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST /api/enrollments/bulk
// @desc    Enroll multiple students in courses
router.post('/bulk', async (req, res) => {
    const { enrollments } = req.body;
    
    try {
        if (!enrollments || !Array.isArray(enrollments)) {
            return res.status(400).json({ msg: 'enrollments array is required' });
        }

        const results = [];
        const errors = [];

        for (const enrollment of enrollments) {
            try {
                if (!enrollment.studentId || !enrollment.courseId) {
                    errors.push({ enrollment, error: 'studentId and courseId are required' });
                    continue;
                }

                const newEnrollment = new Enrollment(enrollment);
                await newEnrollment.save();
                results.push(newEnrollment);
            } catch (err) {
                if (err.code === 11000) {
                    errors.push({ enrollment, error: 'Student already enrolled in this course' });
                } else {
                    errors.push({ enrollment, error: err.message });
                }
            }
        }

        res.status(201).json({
            success: results.length,
            failed: errors.length,
            results,
            errors
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET /api/enrollments/student/:studentId
// @desc    Get all enrollments for a specific student
router.get('/student/:studentId', async (req, res) => {
    try {
        const { studentId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(studentId)) {
            return res.status(400).json({ msg: 'Invalid studentId format' });
        }
        const enrollments = await Enrollment.find({ studentId })
            //.populate('courseId', 'name description')
            .populate('studentId', 'name email');
        res.json(enrollments);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET /api/enrollments/course/:courseId
// @desc    Get all enrollments for a specific course
router.get('/course/:courseId', async (req, res) => {
    try {
        const { courseId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(courseId)) {
            return res.status(400).json({ msg: 'Invalid courseId format' });
        }
        const enrollments = await Enrollment.find({ courseId })
            .populate('studentId', 'name email')
            .populate('courseId', 'name description');
        res.json(enrollments);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST /api/enrollments/self-enroll
// @desc    Student enrolls themselves in a course (studentId from JWT)
router.post('/self-enroll', async (req, res) => {
    const { courseId } = req.body;
    // Get user info from gateway's JWT verification (passed in headers)
    const studentId = req.headers['x-user-id'] || req.user?.id;
    
    try {
        if (!courseId) {
            return res.status(400).json({ msg: 'courseId is required' });
        }

        if (!studentId) {
            return res.status(401).json({ msg: 'Authentication required' });
        }

        // Validate ObjectId format
        if (!mongoose.Types.ObjectId.isValid(courseId)) {
            return res.status(400).json({ msg: 'Invalid courseId format' });
        }

        const enrollment = new Enrollment({ studentId, courseId });
        await enrollment.save();
        res.status(201).json(enrollment);
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({ msg: 'You are already enrolled in this course' });
        }
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET /api/enrollments
// @desc    Get all enrollments
router.get('/', async (req, res) => {
    try {
        const enrollments = await Enrollment.find()
            .populate('studentId', 'name email')
            .populate('courseId', 'name description');
        res.json(enrollments);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
