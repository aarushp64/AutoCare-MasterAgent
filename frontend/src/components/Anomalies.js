import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Anomalies = () => {
  const [anomalies, setAnomalies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAnomalies();
  }, []);

  const fetchAnomalies = async () => {
    try {
      const response = await axios.get('/api/anomalies');
      setAnomalies(response.data.anomalies);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch anomalies');
      setLoading(false);
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return '#dc3545';
      case 'high': return '#fd7e14';
      case 'medium': return '#ffc107';
      case 'low': return '#28a745';
      default: return '#6c757d';
    }
  };

  if (loading) return <div className="loading">Loading anomalies...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div>
      <h1>Detected Anomalies</h1>
      
      {anomalies.length === 0 ? (
        <div className="card">
          <p>No anomalies detected. All vehicles are operating normally.</p>
        </div>
      ) : (
        <div className="card">
          <table className="table">
            <thead>
              <tr>
                <th>Vehicle ID</th>
                <th>Anomaly Type</th>
                <th>Metric</th>
                <th>Value</th>
                <th>Threshold</th>
                <th>Severity</th>
                <th>Timestamp</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {anomalies.map((anomaly, index) => (
                <tr key={index}>
                  <td>{anomaly.vehicle_id}</td>
                  <td>{anomaly.anomaly_type}</td>
                  <td>{anomaly.metric}</td>
                  <td style={{ color: getSeverityColor(anomaly.severity), fontWeight: 'bold' }}>
                    {anomaly.value}
                  </td>
                  <td>{anomaly.threshold}</td>
                  <td>
                    <span style={{ 
                      color: getSeverityColor(anomaly.severity),
                      fontWeight: 'bold',
                      textTransform: 'uppercase'
                    }}>
                      {anomaly.severity}
                    </span>
                  </td>
                  <td>{new Date(anomaly.timestamp).toLocaleString()}</td>
                  <td>{anomaly.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="card">
        <h3>Anomaly Summary</h3>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <div>
            <strong>Total Anomalies:</strong> {anomalies.length}
          </div>
          <div>
            <strong>Critical:</strong> {anomalies.filter(a => a.severity === 'critical').length}
          </div>
          <div>
            <strong>High Severity:</strong> {anomalies.filter(a => a.severity === 'high').length}
          </div>
          <div>
            <strong>Medium Severity:</strong> {anomalies.filter(a => a.severity === 'medium').length}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Anomalies;
