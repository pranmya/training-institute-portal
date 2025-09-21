import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

const HomePage = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');

        if (!token) {
            // If there's no token, go to the login page
            navigate('/login');
            return;
        }

        try {
            // If a token exists, decode it to find the user's role
            const decodedToken = jwtDecode(token);
            const userRole = decodedToken.user?.role;

            // Redirect based on the user's role
            if (userRole === 'admin') {
                navigate('/admin-dashboard');
            } else {
                navigate('/student-dashboard');
            }
        } catch (error) {
            // If the token is invalid for any reason, clear it and send to login
            console.error("Invalid token:", error);
            localStorage.removeItem('token');
            navigate('/login');
        }
    }, [navigate]);

    // You can show a simple loading message while the redirect happens
    return <p>Loading...</p>;
};

export default HomePage;