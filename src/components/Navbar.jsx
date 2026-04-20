import React from 'react';

function Navbar({ user, onLogout }) {
  return (
    <div className="navbar">
      <div>Welcome, {user?.name}</div>
      <div>
        <button className="btn small" onClick={onLogout}>Logout</button>
      </div>
    </div>
  );
}

export default Navbar;
