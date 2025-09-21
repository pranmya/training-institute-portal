import axios from 'axios';

// Create a new instance of axios
const api = axios.create({
    baseURL: 'http://localhost:5000/api', // The base URL of your API gateway
});

// Add a request interceptor to include the token in all requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;