import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axiosConfig';

const CourseDetailPage = () => {
    const { courseId } = useParams();
    const [course, setCourse] = useState(null);
    
    // State for schedules
    const [schedules, setSchedules] = useState([]);
    
    // State for the module form
    const [moduleName, setModuleName] = useState('');
    const [moduleDescription, setModuleDescription] = useState('');

    // State for the schedule form
    const [batchName, setBatchName] = useState('');
    const [dayOfWeek, setDayOfWeek] = useState('Monday');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [instructor, setInstructor] = useState('');
    
    // State for messages and errors
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    // Fetch both course and schedules data
    const fetchData = async () => {
        try {
            // Use Promise.all to fetch both in parallel for efficiency
            const [courseResponse, schedulesResponse] = await Promise.all([
                api.get(`/courses/${courseId}`),
                api.get(`/schedules/course/${courseId}`)
            ]);
            setCourse(courseResponse.data);
            setSchedules(schedulesResponse.data);
        } catch (err) {
            setError('Could not fetch course and schedule details.');
        }
    };

    useEffect(() => {
        fetchData();
    }, [courseId]);

    const handleAddModule = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        try {
            await api.post(`/courses/${courseId}/modules`, { name: moduleName, description: moduleDescription });
            setMessage(`Module "${moduleName}" added successfully!`);
            setModuleName('');
            setModuleDescription('');
            fetchData(); // Refresh all data
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to add module.');
        }
    };
    
    // Function to handle adding a schedule
    const handleAddSchedule = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        try {
            await api.post('/schedules', {
                courseId,
                batchName,
                dayOfWeek,
                startTime,
                endTime,
                instructor,
            });
            setMessage(`Schedule "${batchName}" added successfully!`);
            // Clear the form
            setBatchName('');
            setDayOfWeek('Monday');
            setStartTime('');
            setEndTime('');
            setInstructor('');
            fetchData(); // Refresh all data
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to add schedule.');
        }
    };

    if (!course) return <p>Loading...</p>;

    return (
        <div>
            <Link to="/admin-dashboard">← Back to Dashboard</Link>
            <h2>{course.name}</h2>
            <p>{course.description}</p>
            <hr />

            {/* Modules Section */}
            <h3>Modules</h3>
            {course.modules && course.modules.length > 0 ? (
                <ul>
                    {course.modules.map(m => (
                        <li key={m._id}><strong>{m.name}</strong>: {m.description}</li>
                    ))}
                </ul>
            ) : <p>No modules have been added to this course yet.</p>}
            
            <h4>Add New Module</h4>
            <form onSubmit={handleAddModule}>
                <input
                    type="text"
                    placeholder="Module Name"
                    value={moduleName}
                    onChange={(e) => setModuleName(e.target.value)}
                    required
                />
                <textarea
                    placeholder="Module Description"
                    value={moduleDescription}
                    onChange={(e) => setModuleDescription(e.target.value)}
                    required
                ></textarea>
                <button type="submit">Add Module</button>
            </form>
            
            <hr style={{ margin: '2rem 0' }} />

            {/* Schedules Section */}
            <h3>Schedules / Batches</h3>
            {schedules.length > 0 ? (
                <ul>
                    {schedules.map(s => (
                        <li key={s._id}>
                            <strong>{s.batchName}</strong> ({s.instructor || 'N/A'})
                            <br />
                            {s.dayOfWeek} from {s.startTime} to {s.endTime}
                        </li>
                    ))}
                </ul>
            ) : <p>No schedules created for this course yet.</p>}

            <h4>Add New Schedule</h4>
            <form onSubmit={handleAddSchedule}>
                <input type="text" placeholder="Batch Name (e.g., Morning Batch)" value={batchName} onChange={e => setBatchName(e.target.value)} required />
                <input type="text" placeholder="Instructor Name" value={instructor} onChange={e => setInstructor(e.target.value)} />
                <select value={dayOfWeek} onChange={e => setDayOfWeek(e.target.value)}>
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => <option key={day} value={day}>{day}</option>)}
                </select>
                <input type="time" value={startTime} onChange={e => setStartTime(e.target.value)} required />
                <input type="time" value={endTime} onChange={e => setEndTime(e.target.value)} required />
                <button type="submit">Add Schedule</button>
            </form>

            {/* Display messages */}
            {message && <p style={{ color: 'green' }}>{message}</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </div>
    );
};

export default CourseDetailPage;