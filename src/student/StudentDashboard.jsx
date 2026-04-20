import React from 'react';

function StudentDashboard({ user }) {
  return (
    <div className="page">
      <h2>Student Dashboard</h2>
      <p>Hello <strong>{user?.name}</strong>. From here you can take exam, view results and update profile.</p>
    </div>
  );
}
export default StudentDashboard;
