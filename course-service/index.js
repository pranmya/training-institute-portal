const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002;

// Middleware to parse JSON
app.use(express.json());

// ==========================================================
// >> ADD THE NEW LOGGER CODE HERE <<
app.use((req, res, next) => {
    console.log(`---> Course Service: Received a ${req.method} request for ${req.path}`);
    next();
});
// ==========================================================

// --- Database Connection ---
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Course Service: MongoDB Connected successfully!');
    } catch (err) {
        console.error('Course Service DB Error:', err.message);
        process.exit(1);
    }
};

connectDB();

// --- Define Routes ---
app.use('/api/courses', require('./routes/courses'));

// --- Basic Route for Testing ---
app.get('/', (req, res) => {
    res.send('Course Management Service is running!');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Course service is running on port ${PORT}`);
});