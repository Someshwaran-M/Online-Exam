// Helper: initialize sample data in localStorage
export function loadFromStorage() {
  if (!localStorage.getItem('users')) {
    const users = [
      { id: 's1', role: 'student', name: 'Ravi Kumar', email: 'ravi@example.com', username: 'ravi', password: 'ravi123' },
      { id: 's2', role: 'student', name: 'Sneha R', email: 'sneha@example.com', username: 'sneha', password: 'sneha123' },
      { id: 'admin', role: 'admin', name: 'Administrator', email: 'admin@example.com', username: 'admin', password: 'admin123' },
    ];
    localStorage.setItem('users', JSON.stringify(users));
  }

  if (!localStorage.getItem('questions')) {
    const questions = [
      { id: 'q1', text: 'What is 2 + 2?', options: ['2', '3', '4', '5'], answer: 2, marks: 1 },
      { id: 'q2', text: 'Capital of India?', options: ['Delhi', 'Mumbai', 'Kolkata', 'Chennai'], answer: 0, marks: 1 },
      { id: 'q3', text: 'Which is a programming language?', options: ['HTML', 'CSS', 'JavaScript', 'Photoshop'], answer: 2, marks: 1 },
    ];
    localStorage.setItem('questions', JSON.stringify(questions));
  }

  if (!localStorage.getItem('results')) {
    localStorage.setItem('results', JSON.stringify([]));
  }
}

export function readUsers() {
  return JSON.parse(localStorage.getItem('users') || '[]');
}

export function writeUsers(users) {
  localStorage.setItem('users', JSON.stringify(users));
}

export function readQuestions() {
  return JSON.parse(localStorage.getItem('questions') || '[]');
}

export function writeQuestions(qs) {
  localStorage.setItem('questions', JSON.stringify(qs));
}

export function readResults() {
  return JSON.parse(localStorage.getItem('results') || '[]');
}

export function writeResults(rs) {
  localStorage.setItem('results', JSON.stringify(rs));
}
