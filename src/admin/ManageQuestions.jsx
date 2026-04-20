import React, { useState, useEffect } from 'react';
import { readQuestions, writeQuestions } from '../data/mockData';

function uid() { return 'q' + Math.random().toString(36).slice(2,9); }

function ManageQuestions() {
  const [questions, setQuestions] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ text:'', options:['',''], answer:0, marks:1 });

  useEffect(() => setQuestions(readQuestions()), []);

  const saveQuestions = (next) => {
    writeQuestions(next);
    setQuestions(next);
  };

  const handleAdd = () => {
    const next = [...questions, { id: uid(), ...form }];
    saveQuestions(next);
    setForm({ text:'', options:['',''], answer:0, marks:1 });
  };

  const handleDelete = (id) => {
    const next = questions.filter(q=>q.id!==id);
    saveQuestions(next);
  };

  const startEdit = (q) => {
    setEditing(q.id);
    setForm({ text:q.text, options: [...q.options], answer:q.answer, marks:q.marks });
  };

  const applyEdit = () => {
    const next = questions.map(q => q.id===editing ? { ...q, ...form } : q);
    saveQuestions(next);
    setEditing(null);
    setForm({ text:'', options:['',''], answer:0, marks:1 });
  };

  return (
    <div className="page">
      <h2>Manage Questions</h2>

      <div className="card">
        <label>Question Text</label><br />
        <input value={form.text} onChange={e=>setForm({...form, text:e.target.value})} /><br />

        <label>Options(edit text then press Enter on last option to add another)</label><br />
        {form.options.map((op, i) => (
          <input key={i} value={op} onChange={e=>{
            const ops = [...form.options]; ops[i] = e.target.value; setForm({...form, options: ops});
          }} />
        ))}<br />
        <button className="btn small" onClick={()=>setForm({...form, options: [...form.options, '']})}>Add Option</button><br/>

        <label>Answer index (0-based)</label><br />
        <input value={form.answer} onChange={e=>setForm({...form, answer: Number(e.target.value) })} /><br />

        <label>Marks</label><br />
        <input value={form.marks} onChange={e=>setForm({...form, marks: Number(e.target.value) })} /><br />

        {editing ? (
          <div>
            <button className="btn" onClick={applyEdit}>Save Edit</button>
            <button className="btn ghost" onClick={()=>{ setEditing(null); setForm({ text:'', options:['',''], answer:0, marks:1 }); }}>Cancel</button>
          </div>
        ) : (
          <button className="btn" onClick={handleAdd}>Add Question</button>
        )}
      </div>

      <div style={{marginTop:16}}>
        <h3>Existing Questions</h3>
        {questions.length === 0 && <div>No questions</div>}
        <ul>
          {questions.map(q => (
            <li key={q.id} className="qitem">
              <div><strong>{q.text}</strong> ({q.marks} pts)</div>
              <div>Options: {q.options.join(' | ')}</div>
              <div className="qactions">
                <button className="btn small" onClick={()=>startEdit(q)}>Edit</button>
                <button className="btn small ghost" onClick={()=>handleDelete(q.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ManageQuestions;