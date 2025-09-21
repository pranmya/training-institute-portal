const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5004;

app.use(express.json());

// Logger Middleware
app.use((req, res, next) => {
    console.log(`---> Scheduling Service: Received ${req.method} request for ${req.path}`);
    next();
});

// Database Connection
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Scheduling Service: MongoDB Connected successfully!');
    } catch (err) {
        console.error('Scheduling Service DB Error:', err.message);
        process.exit(1);
    }
};

connectDB();

// Define Routes
app.use('/api/schedules', require('./routes/schedules'));

app.get('/', (req, res) => {
    res.send('Scheduling Service is running!');
});

app.listen(PORT, () => {
    console.log(`Scheduling service is running on port ${PORT}`);
});