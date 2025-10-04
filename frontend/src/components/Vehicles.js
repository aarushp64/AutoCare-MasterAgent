import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Vehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      const response = await axios.get('/api/vehicles');
      setVehicles(response.data.vehicles);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch vehicles');
      setLoading(false);
    }
  };

  const runDiagnosis = async (vehicleId) => {
    try {
      const response = await axios.get(`/api/run-diagnosis/${vehicleId}`);
      alert(`Diagnosis completed for ${vehicleId}. Check anomalies page for details.`);
    } catch (err) {
      alert('Failed to run diagnosis');
    }
  };

  if (loading) return <div className="loading">Loading vehicles...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div>
      <h1>Vehicle Fleet</h1>
      
      <div className="grid">
        {vehicles.map(vehicle => (
          <div key={vehicle.id} className="card">
            <h3>{vehicle.model} ({vehicle.year})</h3>
            <p><strong>ID:</strong> {vehicle.id}</p>
            <p><strong>Owner:</strong> {vehicle.owner_name}</p>
            <p><strong>Mileage:</strong> {vehicle.mileage.toLocaleString()} km</p>
            <p><strong>Status:</strong> 
              <span className={`status-${vehicle.status === 'Healthy' ? 'healthy' : 'critical'}`}>
                {vehicle.status}
              </span>
            </p>
            
            <div style={{ marginTop: '15px' }}>
              <h4>Current Metrics:</h4>
              <p>Engine Temp: {vehicle.engine_temp}°C</p>
              <p>Battery: {vehicle.battery_level}%</p>
              <p>Brake Wear: {vehicle.brake_pad_wear}%</p>
              <p>Oil Pressure: {vehicle.oil_pressure} psi</p>
            </div>

            <button 
              className="btn" 
              onClick={() => runDiagnosis(vehicle.id)}
              style={{ marginTop: '10px' }}
            >
              Run Diagnosis
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Vehicles;
