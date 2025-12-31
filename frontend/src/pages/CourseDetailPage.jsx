import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axiosConfig';

const CourseDetailPage = () => {
    const { courseId } = useParams();
    const [course, setCourse] = useState(null);
    const [moduleName, setModuleName] = useState('');
    const [moduleDescription, setModuleDescription] = useState('');
    const [batchName, setBatchName] = useState('');
    const [dayOfWeek, setDayOfWeek] = useState('Monday');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [instructor, setInstructor] = useState('');
    const [schedules, setSchedules] = useState([]);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [courseResponse, schedulesResponse] = await Promise.all([
                    api.get(`/courses/${courseId}`),
                    api.get(`/schedules/course/${courseId}`)
                ]);
                setCourse(courseResponse.data);
                setSchedules(schedulesResponse.data);
            } catch (err) {
                setError('Could not fetch course details.');
            }
        };
        fetchData();
    }, [courseId]);

    const handleAddModule = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        try {
            const response = await api.post(`/courses/${courseId}/modules`, { name: moduleName, description: moduleDescription });
            setCourse(response.data); // Assuming the backend returns the updated course
            setMessage('Module added successfully!');
            setModuleName('');
            setModuleDescription('');
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to add module.');
        }
    };

    const handleAddSchedule = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        try {
            const response = await api.post('/schedules', { courseId, batchName, dayOfWeek, startTime, endTime, instructor });
            setSchedules([...schedules, response.data]);
            setMessage('Schedule added successfully!');
            setBatchName('');
            setDayOfWeek('Monday');
            setStartTime('');
            setEndTime('');
            setInstructor('');
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to add schedule.');
        }
    };

    if (!course) return <div>Loading course details...</div>;

    return (
        <div>
            <Link to="/admin-dashboard"><button>Back to Dashboard</button></Link>
            <h1>{course.name}</h1>
            <p>{course.description}</p>

            {message && <p style={{ color: 'green' }}>{message}</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}

            <h2>Modules</h2>
            {course.modules && course.modules.length > 0 ? (
                <ul>
                    {course.modules.map(m => (
                        <li key={m._id}>
                            <h3>{m.name}</h3>
                            <p>{m.description}</p>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No modules added yet.</p>
            )}

            <h3>Add New Module</h3>
            <form onSubmit={handleAddModule}>
                <div>
                    <label>Module Name</label>
                    <input type="text" value={moduleName} onChange={(e) => setModuleName(e.target.value)} required />
                </div>
                <div>
                    <label>Module Description</label>
                    <textarea value={moduleDescription} onChange={(e) => setModuleDescription(e.target.value)} required></textarea>
                </div>
                <button type="submit">Add Module</button>
            </form>

            <h2>Schedules</h2>
            {schedules.length > 0 ? (
                <ul>
                    {schedules.map(s => (
                        <li key={s._id}>
                            <h4>{s.batchName} ({s.instructor || 'N/A'})</h4>
                            <p>{s.dayOfWeek} from {s.startTime} to {s.endTime}</p>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No schedules created yet.</p>
            )}

            <h3>Add New Schedule</h3>
            <form onSubmit={handleAddSchedule}>
                <div>
                    <label>Batch Name</label>
                    <input type="text" value={batchName} onChange={e => setBatchName(e.target.value)} required />
                </div>
                <div>
                    <label>Instructor Name</label>
                    <input type="text" value={instructor} onChange={e => setInstructor(e.target.value)} />
                </div>
                <div>
                    <label>Day of Week</label>
                    <select value={dayOfWeek} onChange={e => setDayOfWeek(e.target.value)}>
                        <option value="Monday">Monday</option>
                        <option value="Tuesday">Tuesday</option>
                        <option value="Wednesday">Wednesday</option>
                        <option value="Thursday">Thursday</option>
                        <option value="Friday">Friday</option>
                        <option value="Saturday">Saturday</option>
                        <option value="Sunday">Sunday</option>
                    </select>
                </div>
                <div>
                    <label>Start Time</label>
                    <input type="time" value={startTime} onChange={e => setStartTime(e.target.value)} required />
                </div>
                <div>
                    <label>End Time</label>
                    <input type="time" value={endTime} onChange={e => setEndTime(e.target.value)} required />
                </div>
                <button type="submit">Add Schedule</button>
            </form>
        </div>
    );
};

export default CourseDetailPage;