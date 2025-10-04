import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Ueba = () => {
  const [uebaData, setUebaData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUebaData();
  }, []);

  const fetchUebaData = async () => {
    try {
      const response = await axios.get('/api/ueba');
      setUebaData(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch UEBA data');
      setLoading(false);
    }
  };

  const simulateAnomaly = async () => {
    try {
      await axios.post('/api/ueba/simulate-anomaly');
      fetchUebaData();
    } catch (err) {
      alert('Failed to simulate anomaly');
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'HIGH': return '#dc3545';
      case 'MEDIUM': return '#ffc107';
      case 'LOW': return '#28a745';
      default: return '#6c757d';
    }
  };

  if (loading) return <div className="loading">Loading UEBA data...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div>
      <h1>Security Dashboard (UEBA)</h1>
      
      {uebaData?.stats && (
        <div className="grid">
          <div className="card">
            <h3>Security Overview</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#dc3545' }}>
              {uebaData.stats.total_alerts}
            </div>
            <div>Total Alerts</div>
          </div>

          <div className="card">
            <h3>Active Alerts</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ffc107' }}>
              {uebaData.stats.active_alerts}
            </div>
            <div>Currently Active</div>
          </div>

          <div className="card">
            <h3>Total Logs</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#007bff' }}>
              {uebaData.stats.total_logs}
            </div>
            <div>Agent Activities</div>
          </div>
        </div>
      )}

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3>Security Alerts</h3>
          <button className="btn btn-danger" onClick={simulateAnomaly}>
            Simulate Anomaly
          </button>
        </div>

        {uebaData?.alerts?.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px', color: '#28a745' }}>
            <h4>✅ No Security Alerts</h4>
            <p>All agent activities are within normal parameters.</p>
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Alert ID</th>
                <th>Agent</th>
                <th>Action</th>
                <th>Alert Type</th>
                <th>Severity</th>
                <th>Status</th>
                <th>Timestamp</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {uebaData?.alerts?.map(alert => (
                <tr key={alert.alert_id}>
                  <td>{alert.alert_id}</td>
                  <td>{alert.agent}</td>
                  <td>{alert.action}</td>
                  <td>{alert.alert_type}</td>
                  <td>
                    <span style={{ 
                      color: getSeverityColor(alert.severity),
                      fontWeight: 'bold'
                    }}>
                      {alert.severity}
                    </span>
                  </td>
                  <td>
                    <span className={`status-${alert.status === 'ACTIVE' ? 'critical' : 'healthy'}`}>
                      {alert.status}
                    </span>
                  </td>
                  <td>{new Date(alert.timestamp).toLocaleString()}</td>
                  <td>{alert.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="card">
        <h3>Agent Activity Logs</h3>
        {uebaData?.logs?.length === 0 ? (
          <p>No activity logs available.</p>
        ) : (
          <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {uebaData.logs.map((log, index) => (
              <div key={index} style={{ 
                border: '1px solid #ddd', 
                borderRadius: '4px', 
                padding: '10px', 
                marginBottom: '5px',
                backgroundColor: log.alert_type ? '#fff5f5' : '#f8f9fa'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong>{log.agent}</strong> - {log.action}
                    {log.alert_type && (
                      <span style={{ color: '#dc3545', marginLeft: '10px' }}>
                        🚨 {log.alert_type}
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#666' }}>
                    {new Date(log.timestamp).toLocaleString()}
                  </div>
                </div>
                {log.details && Object.keys(log.details).length > 0 && (
                  <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '5px' }}>
                    Details: {JSON.stringify(log.details)}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card">
        <h3>Agent Activity Summary</h3>
        {uebaData?.stats?.agent_activity && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
            {Object.entries(uebaData.stats.agent_activity).map(([agent, count]) => (
              <div key={agent} style={{ 
                padding: '10px', 
                border: '1px solid #ddd', 
                borderRadius: '4px',
                textAlign: 'center'
              }}>
                <div style={{ fontWeight: 'bold' }}>{agent}</div>
                <div style={{ fontSize: '1.5rem', color: '#007bff' }}>{count}</div>
                <div style={{ fontSize: '0.8rem', color: '#666' }}>activities</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Ueba;
