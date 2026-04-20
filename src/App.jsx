import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Login from './auth/Login';
import ProtectedRoute from './auth/ProtectedRoute';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

import AdminDashboard from './admin/AdminDashboard';
import ManageQuestions from './admin/ManageQuestions';
import ManageStudents from './admin/ManageStudents';
import AdminResults from './admin/AdminResults';

import StudentDashboard from './student/StudentDashboard';
import TakeExam from './student/TakeExam';
import StudentResults from './student/StudentResults';
import UpdateProfile from './student/UpdateProfile';

import { loadFromStorage } from './data/mockData';

function App() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('currentUser'));
    if (stored) setUser(stored);
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem('currentUser', JSON.stringify(user));
    else localStorage.removeItem('currentUser');
  }, [user]);

  // initialize data in localStorage if not present
  useEffect(() => loadFromStorage(), []);

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  return (
    <div className="app-root">
      <Routes>
        <Route path="/" element={<Login setUser={setUser} />} />

        {/* Admin routes */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute user={user} roleRequired="admin">
              <div className="layout">
                <Sidebar user={user} setUser={setUser} />
                <div className="main">
                  <Navbar user={user} onLogout={handleLogout} />
                  <Routes>
                    <Route index element={<AdminDashboard />} />
                    <Route path="manage-questions" element={<ManageQuestions />} />
                    <Route path="manage-students" element={<ManageStudents />} />
                    <Route path="results" element={<AdminResults />} />
                  </Routes>
                </div>
              </div>
            </ProtectedRoute>
          }
        />

        {/* Student routes */}
        <Route
          path="/student/*"
          element={
            <ProtectedRoute user={user} roleRequired="student">
              <div className="layout">
                <Sidebar user={user} setUser={setUser} />
                <div className="main">
                  <Navbar user={user} onLogout={handleLogout} />
                  <Routes>
                    <Route index element={<StudentDashboard user={user} />} />
                    <Route path="take-exam" element={<TakeExam user={user} />} />
                    <Route path="results" element={<StudentResults user={user} />} />
                    <Route path="profile" element={<UpdateProfile user={user} setUser={setUser} />} />
                  </Routes>
                </div>
              </div>
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<div style={{padding:20}}>404 - Not found</div>} />
      </Routes>
    </div>
  );
}

export default App;
