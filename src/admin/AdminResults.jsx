import React from 'react';
import { readResults } from '../data/mockData';

function AdminResults() {
  const results = readResults();
  return (
    <div className="page">
      <h2>Reports / Results</h2>
      {results.length === 0 && <div>No results yet</div>}
      {results.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Score</th>
              <th>Total</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r, i) => (
              <tr key={i}><td>{r.studentName}</td><td>{r.score}</td><td>{r.total}</td><td>{new Date(r.date).toLocaleString()}</td></tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminResults;