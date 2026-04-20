import React from 'react';
import { readResults } from '../data/mockData';

function StudentResults({ user }) {
  const results = readResults().filter(r => r.studentId === user.id);
  return (
    <div className="page">
      <h2>Your Results</h2>
      {results.length === 0 && <div>No results yet.</div>}
      {results.length > 0 && (
        <table>
          <thead><tr><th>Score</th><th>Total</th><th>Date</th></tr></thead>
          <tbody>
            {results.map((r,i)=>(
              <tr key={i}><td>{r.score}</td><td>{r.total}</td><td>{new Date(r.date).toLocaleString()}</td></tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentResults;
