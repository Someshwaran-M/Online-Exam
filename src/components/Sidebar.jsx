import React from 'react';
import { Link } from 'react-router-dom';

function Sidebar({ user }) {
  return (
    <div className="sidebar">
      <h3>Online Exam</h3>
      <nav>
        {user?.role === 'admin' ? (
          <>
            <Link to="/admin">Dashboard</Link>
            <Link to="/admin/manage-questions">Manage Questions</Link>
            <Link to="/admin/manage-students">Manage Students</Link>
            <Link to="/admin/results">Reports / Results</Link>
          </>
        ) : (
          <>
            <Link to="/student">Dashboard</Link>
            <Link to="/student/take-exam">Take Exam</Link>
            <Link to="/student/results">View Results</Link>
            <Link to="/student/profile">Update Profile</Link>
          </>
        )}
      </nav>
    </div>
  );
}

export default Sidebar;