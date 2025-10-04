import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    vehicle_id: '',
    service_type: 'General Maintenance',
    preferred_time: ''
  });

  useEffect(() => {
    fetchAppointments();
    fetchAvailableSlots();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await axios.get('/api/appointments');
      setAppointments(response.data.appointments);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch appointments');
      setLoading(false);
    }
  };

  const fetchAvailableSlots = async () => {
    try {
      const response = await axios.get('/api/appointments/available-slots');
      setAvailableSlots(response.data.slots);
    } catch (err) {
      console.error('Failed to fetch available slots');
    }
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/appointments', bookingForm);
      if (response.data.status === 'success') {
        alert('Appointment booked successfully!');
        setShowBookingForm(false);
        setBookingForm({ vehicle_id: '', service_type: 'General Maintenance', preferred_time: '' });
        fetchAppointments();
        fetchAvailableSlots();
      } else {
        alert('Failed to book appointment');
      }
    } catch (err) {
      alert('Failed to book appointment');
    }
  };

  const updateAppointmentStatus = async (appointmentId, status) => {
    try {
      await axios.put(`/api/appointments/${appointmentId}/status`, null, {
        params: { status }
      });
      fetchAppointments();
    } catch (err) {
      alert('Failed to update appointment status');
    }
  };

  if (loading) return <div className="loading">Loading appointments...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div>
      <h1>Service Appointments</h1>
      
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3>Appointments ({appointments.length})</h3>
          <button 
            className="btn btn-success" 
            onClick={() => setShowBookingForm(!showBookingForm)}
          >
            {showBookingForm ? 'Cancel' : 'Book New Appointment'}
          </button>
        </div>

        {showBookingForm && (
          <form onSubmit={handleBookingSubmit} style={{ marginTop: '20px', padding: '20px', border: '1px solid #ddd', borderRadius: '4px' }}>
            <h4>Book New Appointment</h4>
            <div style={{ marginBottom: '15px' }}>
              <label>Vehicle ID:</label>
              <input
                type="text"
                value={bookingForm.vehicle_id}
                onChange={(e) => setBookingForm({...bookingForm, vehicle_id: e.target.value})}
                placeholder="e.g., V001"
                required
                style={{ marginLeft: '10px', padding: '5px', width: '200px' }}
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label>Service Type:</label>
              <select
                value={bookingForm.service_type}
                onChange={(e) => setBookingForm({...bookingForm, service_type: e.target.value})}
                style={{ marginLeft: '10px', padding: '5px', width: '200px' }}
              >
                <option value="General Maintenance">General Maintenance</option>
                <option value="Engine Repair">Engine Repair</option>
                <option value="Brake Service">Brake Service</option>
                <option value="Battery Replacement">Battery Replacement</option>
                <option value="Oil Change">Oil Change</option>
              </select>
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label>Preferred Time:</label>
              <input
                type="datetime-local"
                value={bookingForm.preferred_time}
                onChange={(e) => setBookingForm({...bookingForm, preferred_time: e.target.value})}
                style={{ marginLeft: '10px', padding: '5px' }}
              />
            </div>
            <button type="submit" className="btn">Book Appointment</button>
          </form>
        )}

        {appointments.length === 0 ? (
          <p>No appointments scheduled.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Appointment ID</th>
                <th>Vehicle ID</th>
                <th>Service Type</th>
                <th>Center</th>
                <th>Date & Time</th>
                <th>Status</th>
                <th>Cost</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map(appointment => (
                <tr key={appointment.appointment_id}>
                  <td>{appointment.appointment_id}</td>
                  <td>{appointment.vehicle_id}</td>
                  <td>{appointment.service_type}</td>
                  <td>{appointment.center_name}</td>
                  <td>{new Date(appointment.slot_time).toLocaleString()}</td>
                  <td>
                    <span className={`status-${appointment.status === 'confirmed' ? 'healthy' : 'warning'}`}>
                      {appointment.status}
                    </span>
                  </td>
                  <td>₹{appointment.estimated_cost}</td>
                  <td>
                    {appointment.status === 'confirmed' && (
                      <button 
                        className="btn btn-success" 
                        onClick={() => updateAppointmentStatus(appointment.appointment_id, 'completed')}
                      >
                        Mark Complete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="card">
        <h3>Available Time Slots</h3>
        {availableSlots.length === 0 ? (
          <p>No available slots.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '10px' }}>
            {availableSlots.slice(0, 12).map(slot => (
              <div key={slot.slot_id} style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}>
                <strong>{slot.center_name}</strong><br />
                {new Date(slot.slot_time).toLocaleString()}<br />
                <small>Duration: {slot.duration_minutes} minutes</small>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Appointments;
