import React, { useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import api from '../api/axiosConfig';

const StudentDashboardPage = () => {
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [user, setUser] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            const decodedToken = jwtDecode(token);
            setUser(decodedToken.user);
        }
    }, []);

    useEffect(() => {
        const fetchEnrolledCourses = async () => {
            if (user) {
                try {
                    const response = await api.get(`/enrollments/student/${user.id}`);
                    setEnrolledCourses(response.data);
                } catch (err) {
                    setError('Failed to fetch enrolled courses.');
                }
            }
        };
        fetchEnrolledCourses();
    }, [user]);

    return (
        <div>
            <h1>Student Dashboard</h1>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {user && <h2>Welcome, {user.name}</h2>}
            <h3>Enrolled Courses</h3>
            {enrolledCourses.length === 0 ? (
                <p>You are not enrolled in any courses yet.</p>
            ) : (
                <ul>
                    {enrolledCourses.map((enrollment) => (
                        <li key={enrollment._id}>
                            <h4>{enrollment.course.name}</h4>
                            <p>{enrollment.course.description}</p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default StudentDashboardPage;