import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import Vehicles from './components/Vehicles';
import Anomalies from './components/Anomalies';
import Appointments from './components/Appointments';
import Feedback from './components/Feedback';
import Ueba from './components/Ueba';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="container">
            <h1>🚗 AutoCare MasterAgent</h1>
            <nav>
              <Link to="/">Dashboard</Link>
              <Link to="/vehicles">Vehicles</Link>
              <Link to="/anomalies">Anomalies</Link>
              <Link to="/appointments">Appointments</Link>
              <Link to="/feedback">Feedback</Link>
              <Link to="/ueba">Security (UEBA)</Link>
            </nav>
          </div>
        </nav>

        <div className="container">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/vehicles" element={<Vehicles />} />
            <Route path="/anomalies" element={<Anomalies />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/ueba" element={<Ueba />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
