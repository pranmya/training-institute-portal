import React, { useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import api from '../api/axiosConfig';
import { Typography, Box, Card, CardContent, Divider, CircularProgress } from '@mui/material';

const StudentDashboardPage = () => {
    const [timetable, setTimetable] = useState([]);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            setLoading(false);
            return;
        }
        try {
            const decodedToken = jwtDecode(token);
            setUser(decodedToken.user);

            const fetchTimetable = async () => {
                setLoading(true);
                const response = await api.get(`/timetable/student/${decodedToken.user.id}`);
                setTimetable(response.data);
                setLoading(false);
            };
            fetchTimetable();
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    }, []);

    if (loading) {
        return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
    }

    return (
        <Box>
            <Typography variant="h4" gutterBottom>My Timetable</Typography>
            {timetable.length > 0 ? (
                timetable.map(({ course, schedules }) => (
                    <Card key={course._id} sx={{ mb: 3 }}>
                        <CardContent>
                            <Typography variant="h5">{course.name}</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{course.description}</Typography>
                            <Divider sx={{ mb: 2 }} />
                            <Typography variant="h6">Schedules:</Typography>
                            {schedules.length > 0 ? (
                                <List>
                                    {schedules.map(schedule => (
                                        <ListItem key={schedule._id} disablePadding>
                                            <ListItemText 
                                                primary={`${schedule.batchName} (${schedule.dayOfWeek})`}
                                                secondary={`Time: ${schedule.startTime} - ${schedule.endTime} | Instructor: ${schedule.instructor || 'N/A'}`}
                                            />
                                        </ListItem>
                                    ))}
                                </List>
                            ) : <Typography>No schedule assigned yet.</Typography>}
                        </CardContent>
                    </Card>
                ))
            ) : <Typography>You are not enrolled in any courses yet.</Typography>}
        </Box>
    );
};

// You might need to add these imports if they are not already there
import { List, ListItem, ListItemText } from '@mui/material';
export default StudentDashboardPage;