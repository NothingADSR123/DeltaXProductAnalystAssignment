import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LeadListing from './pages/LeadListing';
import LeadDetails from './pages/LeadDetails';
import LeadPipeline from './pages/LeadPipeline';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
        <Navbar />
        <main style={{ paddingTop: '84px', paddingBottom: '40px', paddingLeft: '24px', paddingRight: '24px', maxWidth: '1440px', margin: '0 auto' }}>
          <Routes>
            <Route path="/" element={<LeadListing />} />
            <Route path="/lead/:id" element={<LeadDetails />} />
            <Route path="/pipeline" element={<LeadPipeline />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
