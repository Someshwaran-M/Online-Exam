import React, { useEffect, useState, useRef } from 'react';
import { readQuestions, readResults, writeResults } from '../data/mockData';

function TakeExam({ user }) {
  const questions = readQuestions();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);

  // timer (simple) - e.g., 10 minutes total
  const TOTAL_SECONDS = 10 * 60; // change as you want
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const timerRef = useRef(null);

  useEffect(()=>{
    timerRef.current = setInterval(()=>{
      setSecondsLeft(s => {
        if (s <= 1) {
          clearInterval(timerRef.current);
          finishExam();
          return 0;
        }
        return s-1;
      });
    }, 1000);
    return ()=>clearInterval(timerRef.current);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[]);

  useEffect(()=>{
    if (finished) clearInterval(timerRef.current);
  },[finished]);

  const setAnswer = (qid, optIdx) => setAnswers(a => ({...a, [qid]: optIdx}));

  const finishExam = () => {
    if (finished) return;
    const qs = questions;
    let s = 0, total = 0;
    qs.forEach(q => { total += q.marks || 1; if (answers[q.id] === q.answer) s += (q.marks || 1); });
    setScore(s);
    setFinished(true);
    const results = readResults();
    results.push({ studentId: user.id, studentName: user.name, score: s, total, date: new Date().toISOString() });
    writeResults(results);
  };

  if (questions.length === 0) return <div className="page">No questions available.</div>;

  if (finished) return (
    <div className="page">
      <h2>Exam Finished</h2>
      <p>Your Score: <strong>{score}</strong></p>
    </div>
  );

  const q = questions[index];
  const mins = Math.floor(secondsLeft/60);
  const secs = secondsLeft % 60;

  return (
    <div className="page">
      <h2>Take Exam</h2>
      <div className="exam-meta">Time left: {mins}:{secs.toString().padStart(2,'0')}</div>

      <div className="card1">
        <div className="qtext">{index+1}. {q.text}</div>
        <div className="options">
          {q.options.map((op, i) => (
            <label key={i} className={answers[q.id]===i ? 'opt selected' : 'opt'}>
              <input type="radio" name={q.id} checked={answers[q.id]===i} onChange={()=>setAnswer(q.id,i)} /> {op}
            </label>
          ))}
        </div>
      </div>

      <div style={{marginTop:12}}>
        <button className="btn small" disabled={index===0} onClick={()=>setIndex(i=>i-1)}>Previous</button>
        <button className="btn small1" disabled={index===questions.length-1} onClick={()=>setIndex(i=>i+1)}>Next</button>
        <button className="btn1" onClick={finishExam}>Finish Exam</button>
      </div>

    </div>
  );
}

export default TakeExam;
