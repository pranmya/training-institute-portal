const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001; // User service will run on port 5001

// Middleware to parse JSON bodies
app.use(express.json());

// --- Database Connection ---
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected successfully!');
    } catch (err) {
        console.error('MongoDB connection error:', err.message);
        // Exit process with failure
        process.exit(1);
    }
};

connectDB(); // Call the function to connect to the database

// --- Define Routes ---
app.use('/api/auth', require('./routes/auth'));

// --- Basic Route for Testing ---
app.get('/', (req, res) => {
    res.send('User Authentication Service is running!');
});

// Start the server
app.listen(PORT, () => {
    console.log(`User service is running on port ${PORT}`);
});