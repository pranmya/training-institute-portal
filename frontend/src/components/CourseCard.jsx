import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';

const CourseCard = ({ course, isEnrolled, onEnrollmentSuccess }) => {
    const [schedules, setSchedules] = useState([]);
    const [enrollError, setEnrollError] = useState('');
    const [enrollSuccess, setEnrollSuccess] = useState('');

    useEffect(() => {
        const fetchSchedules = async () => {
            try {
                const response = await api.get(`/schedules/course/${course._id}`);
                setSchedules(response.data);
            } catch (err) {
                console.error(`Failed to fetch schedules for ${course.name}`, err);
            }
        };
        fetchSchedules();
    }, [course._id, course.name]);

    const handleEnroll = async () => {
        setEnrollError('');
        setEnrollSuccess('');
        try {
            await api.post('/enrollments/self-enroll', { courseId: course._id });
            setEnrollSuccess('Successfully enrolled!');
            onEnrollmentSuccess(course._id); // Notify parent component
        } catch (err) {
            setEnrollError(err.response?.data?.msg || 'Failed to enroll.');
        }
    };

    return (
        <div style={{ border: '1px solid black', padding: '10px', margin: '10px' }}>
            <h3>{course.name}</h3>
            <p>{course.description}</p>
            <h4>Schedules:</h4>
            {schedules.length > 0 ? (
                <ul>
                    {schedules.map(schedule => (
                        <li key={schedule._id}>
                            {schedule.batchName} ({schedule.dayOfWeek}) - {schedule.startTime} to {schedule.endTime}
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No schedules available yet.</p>
            )}
            <button onClick={handleEnroll} disabled={isEnrolled}>
                {isEnrolled ? 'Already Enrolled' : 'Enroll Now'}
            </button>
            {enrollSuccess && <p style={{ color: 'green' }}>{enrollSuccess}</p>}
            {enrollError && <p style={{ color: 'red' }}>{enrollError}</p>}
        </div>
    );
};

export default CourseCard;