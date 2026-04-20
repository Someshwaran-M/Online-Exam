import React, { useEffect, useState } from 'react';
import { readUsers, writeUsers } from '../data/mockData';

function ManageStudents() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name:'', email:'', username:'', password:'' });

  useEffect(()=> setStudents(readUsers().filter(u=>u.role==='student')), []);

  const addStudent = () => {
    const users = readUsers();
    const id = 's' + Math.random().toString(36).slice(2,8);
    users.push({ id, role:'student', ...form });
    writeUsers(users);
    setStudents(users.filter(u=>u.role==='student'));
    setForm({ name:'', email:'', username:'', password:'' });
  };

  const deleteStudent = (id) => {
    let users = readUsers().filter(u=>u.id!==id);
    writeUsers(users);
    setStudents(users.filter(u=>u.role==='student'));
  };

  return (
    <div className="page">
      <h2>Manage Students</h2>
      <div className="card">
        <label>Name</label><br />
        <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} /><br />
        <label>Email</label><br />
        <input value={form.email} onChange={e=>setForm({...form, email:e.target.value})} /><br />
        <label>Username</label><br />
        <input value={form.username} onChange={e=>setForm({...form, username:e.target.value})} /><br />
        <label>Password</label><br />
        <input value={form.password} onChange={e=>setForm({...form, password:e.target.value})} /><br />
        <button className="btn" onClick={addStudent}>Add Student</button>
      </div>

      <h3>Students</h3>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Username</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.username}</td>
              <td><button className="btn small ghost" onClick={()=>deleteStudent(s.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ManageStudents;