const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User'); // User model ko import kar rahe hain

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', async (req, res) => {
    console.log('Register body:', req.body);
    // 1. Request body se name, email, password, role nikalo
    const { name, email, password, role } = req.body;

    try {
        // 2. Check karo ki user pehle se exist karta hai ya nahi
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ msg: 'User already exists' });
        }

        // 3. Naya user object banao
        user = new User({
            name,
            email,
            password,
            role,
        });

        // 4. Password ko hash (encrypt) karo
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        // 5. User ko database mein save karo
        await user.save();

        // 6. JWT (Token) create karo
        const payload = {
            user: {
                id: user.id, // Database se mili user ID
                role: user.role,
            },
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '5h' }, // Token 5 ghante mein expire ho jayega
            (err, token) => {
                if (err) throw err;
                res.status(201).json({ token }); // Response mein token bhejo
            }
        );
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});
// @route   POST /api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', async (req, res) => {
    // 1. Request body se email aur password nikalo
    const { email, password } = req.body;

    try {
        // 2. Check karo ki user exist karta hai ya nahi
        let user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }

        // 3. Password ko compare karo
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }

        // 4. Agar sab sahi hai, to token create karo
        const payload = {
            user: {
                id: user.id,
                role: user.role,
            },
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '5h' },
            (err, token) => {
                if (err) throw err;
                res.json({ token, role: user.role}); // Response mein token bhejo
            }
        );
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
// Add this at the end of the file, before module.exports

// @route   GET /api/auth/users
// @desc    Get all users (for admin purposes)
// @access  Private
router.get('/users', async (req, res) => {
    try {
        // Find all users but don't return their passwords
        const users = await User.find().select('-password');
        res.json(users);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;