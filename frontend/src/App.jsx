import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import all page components
import HomePage from './pages/HomePage'; // 1. Import the new HomePage
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import StudentDashboardPage from './pages/StudentDashboardPage';
import UsersPage from './pages/UsersPage';
import CourseDetailPage from './pages/CourseDetailPage';

// Import utility components
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* This is the main entry point of your app */}
      <Route path="/" element={<HomePage />} /> 

      {/* Protected Routes will render inside the Layout */}
      <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route path="/admin-dashboard" element={<AdminDashboardPage />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/course/:courseId" element={<CourseDetailPage />} />
        <Route path="/student-dashboard" element={<StudentDashboardPage />} />
      </Route>
    </Routes>
  );
}

export default App;