const express = require('express');
const cors = require('cors');
const proxy = require('express-http-proxy');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const axios = require('axios'); // Add this at the top of the file

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS and JSON parsing
app.use(cors());

// --- JWT Verify Middleware (protect write routes) ---
function verifyJwt(req, res, next) {
    try {
        const auth = req.headers['authorization'] || '';
        const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
        if (!token) return res.status(401).json({ msg: 'Missing token' });
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded?.user || decoded;
        next();
    } catch (e) {
        return res.status(401).json({ msg: 'Invalid token' });
    }
}

// --- Routing ---
// Protect auth routes, but allow public access to login/register
app.use('/api/auth', (req, res, next) => {
    if (req.path === '/login' || req.path === '/register') {
        return next(); // Skip JWT verification for these routes
    }
    return verifyJwt(req, res, next); // Protect all other routes like /users
});

// Proxy after the security check
app.use('/api/auth', proxy(process.env.USER_SERVICE_URL, {
    parseReqBody: false,
    proxyReqPathResolver: (req) => req.originalUrl,
}));

// Protect non-GET methods on /api/courses
app.use('/api/courses', (req, res, next) => {
    if (req.method !== 'GET') return verifyJwt(req, res, next);
    return next();
});

// If request is for '/api/courses', forward it to Course Service
app.use('/api/courses', proxy(process.env.COURSE_SERVICE_URL, {
    parseReqBody: false,
    proxyReqPathResolver: (req) => req.originalUrl,
}));

// Protect enrollment routes (require JWT for all methods)
app.use('/api/enrollments', verifyJwt);

// If request is for '/api/enrollments', forward it to Enrollment Service
app.use('/api/enrollments', proxy(process.env.ENROLLMENT_SERVICE_URL, {
    parseReqBody: false,
    proxyReqPathResolver: (req) => req.originalUrl,
    proxyReqOptDecorator: (proxyReqOpts, srcReq) => {
        // Pass user ID from JWT to enrollment service
        if (srcReq.user?.id) {
            proxyReqOpts.headers['x-user-id'] = srcReq.user.id;
        }
        return proxyReqOpts;
    },
}));

// Protect non-GET methods on /api/schedules
app.use('/api/schedules', (req, res, next) => {
    if (req.method !== 'GET') return verifyJwt(req, res, next);
    return next();
});

// If request is for '/api/schedules', forward it to Scheduling Service
app.use('/api/schedules', proxy(process.env.SCHEDULING_SERVICE_URL, {
    parseReqBody: false,
    proxyReqPathResolver: (req) => req.originalUrl,
}));

// In api-gateway/index.js

// --- Timetable Aggregator Route (IMPROVED VERSION) ---
// In api-gateway/index.js

// --- Timetable Aggregator Route (FINAL CORRECTED VERSION) ---
app.get('/api/timetable/student/:studentId', verifyJwt, async (req, res) => {
    try {
        const { studentId } = req.params;
        const authHeader = { headers: { 'Authorization': req.headers['authorization'] }};

        // 1. Get all enrollments for the student
        const enrollmentsResponse = await axios.get(`${process.env.ENROLLMENT_SERVICE_URL}/api/enrollments/student/${studentId}`, authHeader);
        const enrollments = enrollmentsResponse.data;

        if (!enrollments || enrollments.length === 0) {
            return res.json([]);
        }

        // 2. For each enrollment, get course and schedule details
        const timetablePromises = enrollments.map(async (enrollment) => {
            // ==========================================================
            // >> FIX #1 IS HERE <<
            // Check if the courseId string exists
            if (!enrollment.courseId) {
                console.warn(`Skipping enrollment because courseId is missing. Enrollment ID: ${enrollment._id}`);
                return null;
            }
            
            // >> FIX #2 IS HERE <<
            // Use courseId directly as it is now a string
            const courseId = enrollment.courseId;
            // ==========================================================

            const coursePromise = axios.get(`${process.env.COURSE_SERVICE_URL}/api/courses/${courseId}`);
            const schedulePromise = axios.get(`${process.env.SCHEDULING_SERVICE_URL}/api/schedules/course/${courseId}`);

            const [courseResponse, scheduleResponse] = await Promise.all([coursePromise, schedulePromise]);

            return {
                course: courseResponse.data,
                schedules: scheduleResponse.data
            };
        });
        
        const timetable = (await Promise.all(timetablePromises)).filter(item => item !== null);

        res.json(timetable);

    } catch (error) {
        if (error.response) {
            console.error("Error from downstream service:", error.response.data);
        } else {
            console.error("Timetable aggregator error:", error.message);
        }
        res.status(500).json({ msg: "Error fetching timetable" });
    }
});

// Basic route for the gateway itself
app.get('/', (req, res) => {
    res.send('API Gateway is running.');
});

// Start the server
app.listen(PORT, () => {
    console.log(`API Gateway is running on port ${PORT}`);
});