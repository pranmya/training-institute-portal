const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5003;

// Middleware
app.use(express.json());

// Logger middleware
app.use((req, res, next) => {
    console.log(`---> Enrollment Service: Received a ${req.method} request for ${req.path}`);
    next();
});

// --- Database Connection ---
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Enrollment Service: MongoDB Connected successfully!');
    } catch (err) {
        console.error('Enrollment Service DB Error:', err.message);
        process.exit(1);
    }
};

connectDB();

// Ensure referenced models are registered for population
require('./models/User');
require('./models/Course');

// --- Define Routes ---
app.use('/api/enrollments', require('./routes/enrollments'));

// --- Basic Route for Testing ---
app.get('/', (req, res) => {
    res.send('Enrollment Service is running!');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Enrollment service is running on port ${PORT}`);
});
