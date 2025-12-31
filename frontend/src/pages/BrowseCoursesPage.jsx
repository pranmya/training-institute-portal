import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { jwtDecode } from 'jwt-decode';
import { Link } from 'react-router-dom';
import CourseCard from '../components/CourseCard';

const BrowseCoursesPage = () => {
    const [courses, setCourses] = useState([]);
    const [enrolledCourseIds, setEnrolledCourseIds] = useState(new Set());
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const handleEnrollmentSuccess = (courseId) => {
        setEnrolledCourseIds(prevIds => new Set(prevIds).add(courseId));
    };

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const token = localStorage.getItem('token');
                const decodedToken = jwtDecode(token);
                const studentId = decodedToken.user.id;

                const [coursesResponse, enrollmentsResponse] = await Promise.all([
                    api.get('/courses'),
                    api.get(`/enrollments/student/${studentId}`)
                ]);

                setCourses(coursesResponse.data);

                const enrolledIds = new Set(enrollmentsResponse.data.map(e => e.courseId));
                setEnrolledCourseIds(enrolledIds);

            } catch (err) {
                setError('Failed to fetch data.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return <div>Loading courses...</div>;
    }

    return (
        <div>
            <Link to="/student-dashboard"><button>Back to My Dashboard</button></Link>
            <h1>Browse Available Courses</h1>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <div>
                {courses.map(course => (
                    <CourseCard 
                        key={course._id}
                        course={course}
                        isEnrolled={enrolledCourseIds.has(course._id)}
                        onEnrollmentSuccess={handleEnrollmentSuccess}
                    />
                ))}
            </div>
        </div>
    );
};

export default BrowseCoursesPage;