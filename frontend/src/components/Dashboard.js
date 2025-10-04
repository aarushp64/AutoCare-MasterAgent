import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get('/api/dashboard');
      setDashboardData(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch dashboard data');
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div>
      <h1>Dashboard Overview</h1>
      
      <div className="grid">
        <div className="card">
          <h3>🚗 Vehicles</h3>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#007bff' }}>
            {dashboardData?.vehicles?.total || 0}
          </div>
          <div>
            <span className="status-healthy">Healthy: {dashboardData?.vehicles?.healthy || 0}</span>
            <br />
            <span className="status-critical">Needs Attention: {dashboardData?.vehicles?.needs_attention || 0}</span>
          </div>
        </div>

        <div className="card">
          <h3>⚠️ Anomalies</h3>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#dc3545' }}>
            {dashboardData?.anomalies?.total || 0}
          </div>
          <div>
            <span className="status-critical">Critical: {dashboardData?.anomalies?.critical || 0}</span>
            <br />
            <span className="status-warning">High Severity: {dashboardData?.anomalies?.high_severity || 0}</span>
          </div>
        </div>

        <div className="card">
          <h3>📅 Appointments</h3>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#28a745' }}>
            {dashboardData?.appointments?.total || 0}
          </div>
          <div>
            <span className="status-healthy">Confirmed: {dashboardData?.appointments?.confirmed || 0}</span>
            <br />
            <span className="status-warning">Completed: {dashboardData?.appointments?.completed || 0}</span>
          </div>
        </div>

        <div className="card">
          <h3>⭐ Feedback</h3>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ffc107' }}>
            {dashboardData?.feedback?.average_rating || 0}/5
          </div>
          <div>
            Total Reviews: {dashboardData?.feedback?.total_feedback || 0}
          </div>
        </div>

        <div className="card">
          <h3>🛡️ Security</h3>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#6f42c1' }}>
            {dashboardData?.security?.total_alerts || 0}
          </div>
          <div>
            Active Alerts: {dashboardData?.security?.active_alerts || 0}
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Recent Activity</h3>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <button className="btn" onClick={() => window.location.href = '/anomalies'}>
            View Anomalies
          </button>
          <button className="btn" onClick={() => window.location.href = '/appointments'}>
            Manage Appointments
          </button>
          <button className="btn" onClick={() => window.location.href = '/ueba'}>
            Security Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
