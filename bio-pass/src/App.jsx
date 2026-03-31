import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AdminDashboard } from './components/AdminDashboard';
import { StudentRegistration } from './components/StudentRegistration';
import { Verification } from './components/Verification';
import { Home } from './components/Home';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/register" element={<StudentRegistration />} />
          <Route path="/verify" element={<Verification />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
