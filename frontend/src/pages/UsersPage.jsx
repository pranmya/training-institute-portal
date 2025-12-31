import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import api from '../api/axiosConfig';
import {
    Box, Typography, FormControl, InputLabel, Select, MenuItem, Button, Alert, List, ListItem, ListItemText, Divider, Paper, Link
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const UsersPage = () => {
    const [users, setUsers] = useState([]);
    const [courses, setCourses] = useState([]);
    const [selectedStudent, setSelectedStudent] = useState('');
    const [selectedCourse, setSelectedCourse] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [usersResponse, coursesResponse] = await Promise.all([
                    api.get('/auth/users'),
                    api.get('/courses')
                ]);
                setUsers(usersResponse.data);
                setCourses(coursesResponse.data);
            } catch (err) {
                setError('Failed to fetch data.');
            }
        };
        fetchData();
    }, []);

    const handleEnrollment = async (e) => {
        e.preventDefault();
        if (!selectedStudent || !selectedCourse) {
            setError('Please select both a student and a course.');
            return;
        }
        setError('');
        setMessage('');
        try {
            await api.post('/enrollments', {
                studentId: selectedStudent,
                courseId: selectedCourse,
            });
            setMessage('Student enrolled successfully!');
        } catch (err) {
            setError(err.response?.data?.msg || 'Enrollment failed.');
        }
    };

    return (
        <Box>
            <Button component={RouterLink} to="/admin-dashboard" startIcon={<ArrowBackIcon />} sx={{ mb: 2 }}>
                Back to Dashboard
            </Button>
            <Typography variant="h4" sx={{ mt: 2, mb: 2 }}>Users & Enrollment</Typography>
            
            <Paper sx={{ p: 3, mb: 4 }}>
                <Typography variant="h6" gutterBottom>Enroll Student in Course</Typography>
                <Box component="form" onSubmit={handleEnrollment} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <FormControl fullWidth required>
                        <InputLabel id="student-select-label">Student</InputLabel>
                        <Select labelId="student-select-label" id="student-select" value={selectedStudent} label="Student" onChange={e => setSelectedStudent(e.target.value)}>
                            {users.filter(u => u.role !== 'admin').map(user => <MenuItem key={user._id} value={user._id}>{user.name} ({user.email})</MenuItem>)}
                        </Select>
                    </FormControl>
                    <FormControl fullWidth required>
                        <InputLabel id="course-select-label">Course</InputLabel>
                        <Select labelId="course-select-label" id="course-select" value={selectedCourse} label="Course" onChange={e => setSelectedCourse(e.target.value)}>
                            {courses.map(course => <MenuItem key={course._id} value={course._id}>{course.name}</MenuItem>)}
                        </Select>
                    </FormControl>
                    <Box>
                        <Button type="submit" variant="contained">Enroll Student</Button>
                    </Box>
                    {message && <Alert severity="success">{message}</Alert>}
                    {error && <Alert severity="error">{error}</Alert>}
                </Box>
            </Paper>

            <Paper sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom>All Registered Users</Typography>
                <List>
                    {users.map((user, index) => (
                        <React.Fragment key={user._id}>
                            <ListItem>
                                <ListItemText
                                    primary={user.name}
                                    secondary={`${user.email} - Role: ${user.role}`}
                                />
                            </ListItem>
                            {index < users.length - 1 && <Divider />}
                        </React.Fragment>
                    ))}
                </List>
            </Paper>
        </Box>
    );
};

export default UsersPage;