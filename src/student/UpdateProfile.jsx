import React, { useState } from 'react';
import { readUsers, writeUsers } from '../data/mockData';

function UpdateProfile({ user, setUser }) {
  const [form, setForm] = useState({ name: user.name, email: user.email, password: '' });

  const save = () => {
    const users = readUsers();
    const next = users.map(u => u.id===user.id ? { ...u, name: form.name, email: form.email, password: form.password || u.password } : u);
    writeUsers(next);
    const updated = next.find(u => u.id === user.id);
    setUser(updated);
    alert('Profile updated');
  };

  return (
    <div className="page">
      <h2>Update Profile</h2>
      <div className="card">
        <label>Name</label><br />
        <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} /><br />
        <label>Email</label><br />
        <input value={form.email} onChange={e=>setForm({...form, email:e.target.value})} /><br />
        <label>New Password (leave empty to keep)</label><br />
        <input value={form.password} onChange={e=>setForm({...form, password:e.target.value})} /><br />
        <button className="btn" onClick={save}>Save</button>
      </div>
    </div>
  );
}

export default UpdateProfile;