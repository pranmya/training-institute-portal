import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { Link as RouterLink } from 'react-router-dom';
import {
    Typography, Box, TextField, Button, Paper, List, ListItem, ListItemText, Divider, CircularProgress, Alert, Link
} from '@mui/material';

const AdminDashboardPage = () => {
    const [courses, setCourses] = useState([]);
    const [courseName, setCourseName] = useState('');
    const [courseDescription, setCourseDescription] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchCourses = async () => {
        setLoading(true);
        try {
            const response = await api.get('/courses');
            setCourses(response.data);
        } catch (err) {
            setError('Could not fetch courses.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCourses();
    }, []);

    const handleAddCourse = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        try {
            const response = await api.post('/courses', { name: courseName, description: courseDescription });
            setMessage(`Course "${response.data.name}" added successfully!`);
            setCourseName('');
            setCourseDescription('');
            fetchCourses();
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to add course.');
        }
    };

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h4">Admin Dashboard</Typography>
                <Button component={RouterLink} to="/users" variant="outlined">Manage Users</Button>
            </Box>

            <Paper sx={{ p: 3, mb: 4 }}>
                <Typography variant="h6" gutterBottom>Add New Course</Typography>
                <Box component="form" onSubmit={handleAddCourse}>
                    <TextField fullWidth margin="normal" label="Course Name" value={courseName} onChange={(e) => setCourseName(e.target.value)} required />
                    <TextField fullWidth margin="normal" label="Course Description" multiline rows={3} value={courseDescription} onChange={(e) => setCourseDescription(e.target.value)} required />
                    {message && <Alert severity="success" sx={{ mt: 2 }}>{message}</Alert>}
                    {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
                    <Button type="submit" variant="contained" sx={{ mt: 2 }}>Add Course</Button>
                </Box>
            </Paper>

            <Paper sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom>Existing Courses</Typography>
                {loading ? (
                    <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}><CircularProgress /></Box>
                ) : (
                    <List>
                        {courses.map((course, index) => (
                            <React.Fragment key={course._id}>
                                <ListItem>
                                    <ListItemText
                                        primary={<Link component={RouterLink} to={`/course/${course._id}`} sx={{ textDecoration: 'none', color: 'primary.main' }}>{course.name}</Link>}
                                        secondary={course.description}
                                    />
                                </ListItem>
                                {index < courses.length - 1 && <Divider />}
                            </React.Fragment>
                        ))}
                    </List>
                )}
            </Paper>
        </Box>
    );
};

export default AdminDashboardPage;