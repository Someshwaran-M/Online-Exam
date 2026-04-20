import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { readUsers } from '../data/mockData';
import bg from "../Assets/wp4072615.jpg";

function Login({ setUser }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = readUsers();
    const found = users.find(u => u.username === username && u.password === password);
    if (!found) {
      setError('Invalid Username or Password');
      return;
    }

    setUser(found);
    if (found.role === 'admin') navigate('/admin');
    else navigate('/student');
  };

  return (
    <div
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        height: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div className="center-card">
        <h2>Online Examination Platform</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <label>Username</label>
          <input value={username} onChange={(e) => setUsername(e.target.value)} />

          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

          <button className="btn" type="submit">Login</button>
          {error && <div className="err">{error}</div>}

          <div style={{ marginTop: 12, fontSize: 13 }}>
            <strong>Test accounts:</strong>
            <div>admin / admin123</div>
            <div>ravi / ravi123</div>
            <div>sneha / sneha123</div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;