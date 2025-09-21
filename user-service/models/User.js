const mongoose = require('mongoose');

// User ka structure define kar rahe hain
const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true, // Har user ka email alag hona chahiye
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['student', 'admin',], // Role in teeno mein se ek hi ho sakta hai
        default: 'student', // Agar role nahi diya to default Student hoga
    },
}, {
    timestamps: true, // Yeh automatically 'createdAt' aur 'updatedAt' fields add kar dega
});

// Is schema ko ek model banakar export kar rahe hain taaki hum ise doosri files mein use kar sakein
module.exports = mongoose.model('User', UserSchema);