import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axiosConfig';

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
        <div>
            <Link to="/admin-dashboard">← Back to Dashboard</Link>
            <h2>Users & Enrollment</h2>
            <hr />

            <h3>Enroll Student in Course</h3>
            <form onSubmit={handleEnrollment}>
                <select value={selectedStudent} onChange={e => setSelectedStudent(e.target.value)} required>
                    <option value="">-- Select a Student --</option>
                    {users.map(user => <option key={user._id} value={user._id}>{user.name} ({user.email})</option>)}
                </select>
                <select value={selectedCourse} onChange={e => setSelectedCourse(e.target.value)} required>
                    <option value="">-- Select a Course --</option>
                    {courses.map(course => <option key={course._id} value={course._id}>{course.name}</option>)}
                </select>
                <button type="submit">Enroll Student</button>
                {message && <p style={{ color: 'green' }}>{message}</p>}
                {error && <p style={{ color: 'red' }}>{error}</p>}
            </form>

            <hr />

            <h3>All Registered Users</h3>
            <ul>
                {users.map(user => (
                    <li key={user._id}>
                        <strong>{user.name}</strong> - {user.email}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default UsersPage;