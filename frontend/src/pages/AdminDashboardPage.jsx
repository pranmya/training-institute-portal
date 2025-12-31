import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { Link } from 'react-router-dom';

const AdminDashboardPage = () => {
    const [courses, setCourses] = useState([]);
    const [courseName, setCourseName] = useState('');
    const [courseDescription, setCourseDescription] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const fetchCourses = async () => {
        try {
            const response = await api.get('/courses');
            setCourses(response.data);
        } catch (err) {
            setError('Could not fetch courses.');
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
        <div>
            <h1>Admin Dashboard</h1>
            <Link to="/users"><button>Manage Users</button></Link>

            <h2>Add New Course</h2>
            <form onSubmit={handleAddCourse}>
                <div>
                    <label>Course Name</label>
                    <input type="text" value={courseName} onChange={(e) => setCourseName(e.target.value)} required />
                </div>
                <div>
                    <label>Course Description</label>
                    <textarea value={courseDescription} onChange={(e) => setCourseDescription(e.target.value)} required></textarea>
                </div>
                {message && <p style={{ color: 'green' }}>{message}</p>}
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <button type="submit">Add Course</button>
            </form>

            <h2>Existing Courses</h2>
            {courses.length === 0 ? (
                <p>No courses available.</p>
            ) : (
                <ul>
                    {courses.map((course) => (
                        <li key={course._id}>
                            <Link to={`/course/${course._id}`}>{course.name}</Link>
                            <p>{course.description}</p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default AdminDashboardPage;