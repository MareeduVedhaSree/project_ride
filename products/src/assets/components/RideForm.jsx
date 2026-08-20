// import React, { useState } from 'react';
// import '../styles/RideForm.css';

// const RideForm = ({ onCreate }) => {
    
//   const [form, setForm] = useState({ 
//     name: '', 
//     car: '', 
//     time: '', 
//     source: '', 
//     destination: '' 
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     localStorage.setItem('driverRide', JSON.stringify(form));
//     onCreate(form);
//      alert('Ride created successfully!');
//   };

//   return (
//     <div className="ride-form-container">
//       <h2>Create a Ride</h2>
//       <form onSubmit={handleSubmit} className="ride-form">
//         <div className="form-group">
//           <label>Driver Name</label>
//           <input 
//             name="name" 
//             placeholder="Enter your name" 
//             onChange={handleChange} 
//             required 
//           />
//         </div>
        
//         <div className="form-group">
//           <label>Car Model</label>
//           <input 
//             name="car" 
//             placeholder="Enter car model" 
//             onChange={handleChange} 
//             required 
//           />
//         </div>
        
//         <div className="form-group">
//           <label>Departure Time</label>
//           <input 
//             type="time" 
//             name="time" 
//             onChange={handleChange} 
//             required 
//           />
//         </div>
        
//         <div className="form-group">
//           <label>Source</label>
//           <input 
//             name="source" 
//             placeholder="Starting point" 
//             onChange={handleChange} 
//             required 
//           />
//         </div>
        
//         <div className="form-group">
//           <label>Destination</label>
//           <input 
//             name="destination" 
//             placeholder="Destination" 
//             onChange={handleChange} 
//             required 
//           />
//         </div>
        
//         <button type="submit" className="submit-btn">Create Ride</button>
//       </form>
//     </div>
//   );
// };

// export default RideForm;




import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/RideForm.css';

const RideForm = ({ onCreate }) => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ 
    name: '', 
    car: '', 
    time: '', 
    source: '', 
    destination: '' 
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('driverRide', JSON.stringify(form));
    if (onCreate) onCreate(form);
    alert('🎉 Ride created successfully!');
    navigate('/ride');
  };

  const currentDate = new Date();
  const formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const formattedDate = currentDate.toLocaleDateString();

  return (
    <div className="rideform-page">
      {/* Animated Background */}
      <div className="rideform-bg">
        <div className="rideform-orb orb1-rideform"></div>
        <div className="rideform-orb orb2-rideform"></div>
        <div className="rideform-orb orb3-rideform"></div>
      </div>

      {/* Header */}
      <div className="rideform-header">
        <Link to="/chooseaction" className="rideform-back-btn">← Back</Link>
        <div className="rideform-logo">RIDIFY</div>
        <div className="rideform-header-time">
          <span>{formattedTime}</span>
          <span>{formattedDate}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="rideform-main">
        <div className="rideform-container">
          <div className="rideform-left">
            {/* Form Card */}
            <div className="rideform-card">
              <div className="rideform-title-section">
                <span className="rideform-badge">🚗 Offer a Ride</span>
                <h1 className="rideform-title">Create a Ride</h1>
                <p className="rideform-subtitle">Share your journey and earn money</p>
              </div>

              <form onSubmit={handleSubmit} className="rideform-form">
                <div className="rideform-form-group">
                  <label>
                    <span className="label-icon">👤</span>
                    Driver Name
                  </label>
                  <input 
                    name="name" 
                    placeholder="Enter your full name" 
                    value={form.name}
                    onChange={handleChange} 
                    required 
                  />
                </div>
                
                <div className="rideform-form-group">
                  <label>
                    <span className="label-icon">🚗</span>
                    Car Model
                  </label>
                  <input 
                    name="car" 
                    placeholder="Enter car model (e.g., Maruti Suzuki Swift)" 
                    value={form.car}
                    onChange={handleChange} 
                    required 
                  />
                </div>
                
                <div className="rideform-form-group">
                  <label>
                    <span className="label-icon">⏰</span>
                    Departure Time
                  </label>
                  <input 
                    type="time" 
                    name="time" 
                    value={form.time}
                    onChange={handleChange} 
                    required 
                  />
                </div>
                
                <div className="rideform-row">
                  <div className="rideform-form-group half">
                    <label>
                      <span className="label-icon">📍</span>
                      Source
                    </label>
                    <input 
                      name="source" 
                      placeholder="Starting point" 
                      value={form.source}
                      onChange={handleChange} 
                      required 
                    />
                  </div>
                  
                  <div className="rideform-form-group half">
                    <label>
                      <span className="label-icon">🎯</span>
                      Destination
                    </label>
                    <input 
                      name="destination" 
                      placeholder="Destination" 
                      value={form.destination}
                      onChange={handleChange} 
                      required 
                    />
                  </div>
                </div>
                
                <button type="submit" className="rideform-submit-btn">
                  Create Ride →
                </button>
              </form>

              <div className="rideform-info">
                <div className="info-item">
                  <span>✓</span>
                  <span>Earn up to ₹500 per ride</span>
                </div>
                <div className="info-item">
                  <span>✓</span>
                  <span>Choose your own schedule</span>
                </div>
                <div className="info-item">
                  <span>✓</span>
                  <span>Safe & verified riders</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Info Card */}
          <div className="rideform-right">
            <div className="rideform-stats-card">
              <h3>📊 Quick Stats</h3>
              <div className="stats-list">
                <div className="stat-item">
                  <span className="stat-value">₹500+</span>
                  <span className="stat-label">Average earnings per ride</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">1,000+</span>
                  <span className="stat-label">Active drivers</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">4.8★</span>
                  <span className="stat-label">Driver rating</span>
                </div>
              </div>
            </div>

            <div className="rideform-tips-card">
              <h4>💡 Pro Tips</h4>
              <ul>
                <li>✓ Keep your car clean and tidy</li>
                <li>✓ Be on time for pickups</li>
                <li>✓ Communicate with riders</li>
                <li>✓ Maintain a high rating</li>
              </ul>
            </div>

            <div className="rideform-weather-card">
              <div className="weather-icon">🌤️</div>
              <div className="weather-info">
                <div className="weather-temp">35°C</div>
                <div className="weather-details">
                  <span>💧 Humidity: 66%</span>
                  <span>📍 Vijayawada</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="rideform-footer">
        <div className="rideform-footer-content">
          <div className="footer-copyright">© 2025 RIDIFY. All rights reserved.</div>
          <div className="footer-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RideForm;