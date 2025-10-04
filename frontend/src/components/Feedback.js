import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Feedback = () => {
  const [feedback, setFeedback] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {
    try {
      const response = await axios.get('/api/feedback');
      setFeedback(response.data.feedback);
      setStats(response.data.stats);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch feedback');
      setLoading(false);
    }
  };

  const generateSampleFeedback = async (appointmentId, vehicleId) => {
    try {
      await axios.post(`/api/feedback/generate-sample/${appointmentId}`, null, {
        params: { vehicle_id: vehicleId }
      });
      fetchFeedback();
    } catch (err) {
      alert('Failed to generate sample feedback');
    }
  };

  const getRatingStars = (rating) => {
    return '⭐'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  if (loading) return <div className="loading">Loading feedback...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div>
      <h1>Customer Feedback</h1>
      
      {stats && (
        <div className="grid">
          <div className="card">
            <h3>Overall Rating</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ffc107' }}>
              {stats.average_rating}/5
            </div>
            <div>{getRatingStars(Math.round(stats.average_rating))}</div>
          </div>

          <div className="card">
            <h3>Total Reviews</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#007bff' }}>
              {stats.total_feedback}
            </div>
          </div>

          <div className="card">
            <h3>Rating Distribution</h3>
            {Object.entries(stats.rating_distribution).map(([rating, count]) => (
              <div key={rating} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                <span>{getRatingStars(parseInt(rating))}</span>
                <span>{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="card">
        <h3>Recent Feedback</h3>
        {feedback.length === 0 ? (
          <div>
            <p>No feedback available yet.</p>
            <button 
              className="btn" 
              onClick={() => generateSampleFeedback('APT-1234', 'V001')}
            >
              Generate Sample Feedback
            </button>
          </div>
        ) : (
          <div>
            {feedback.map((item, index) => (
              <div key={index} style={{ 
                border: '1px solid #ddd', 
                borderRadius: '4px', 
                padding: '15px', 
                marginBottom: '10px' 
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong>Appointment:</strong> {item.appointment_id} | 
                    <strong> Vehicle:</strong> {item.vehicle_id}
                  </div>
                  <div style={{ fontSize: '1.2rem' }}>
                    {getRatingStars(item.rating)}
                  </div>
                </div>
                <p style={{ margin: '10px 0' }}><strong>Comments:</strong> {item.comments}</p>
                <div style={{ display: 'flex', gap: '20px', fontSize: '0.9rem', color: '#666' }}>
                  <span><strong>Service Quality:</strong> {item.service_quality}</span>
                  <span><strong>Timeliness:</strong> {item.timeliness}</span>
                  <span><strong>Staff:</strong> {item.staff_friendliness}</span>
                  <span><strong>Recommend:</strong> {item.would_recommend ? 'Yes' : 'No'}</span>
                </div>
                <div style={{ fontSize: '0.8rem', color: '#999', marginTop: '5px' }}>
                  {new Date(item.created_at).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card">
        <h3>Feedback Actions</h3>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button 
            className="btn" 
            onClick={() => generateSampleFeedback('APT-1234', 'V001')}
          >
            Generate Sample for V001
          </button>
          <button 
            className="btn" 
            onClick={() => generateSampleFeedback('APT-1235', 'V002')}
          >
            Generate Sample for V002
          </button>
          <button 
            className="btn" 
            onClick={() => generateSampleFeedback('APT-1236', 'V003')}
          >
            Generate Sample for V003
          </button>
        </div>
      </div>
    </div>
  );
};

export default Feedback;
