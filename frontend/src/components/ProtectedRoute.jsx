import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    // Check for the token in local storage
    const token = localStorage.getItem('token');

    // If no token, redirect to the login page
    if (!token) {
        return <Navigate to="/login" />;
    }

    // If token exists, show the child component (the protected page)
    return children;
};

export default ProtectedRoute;