// import React from 'react';

// const RideDetailsCard = () => {
//   const styles = {
//     card: {
//       maxWidth: '400px',
//       margin: '40px auto',
//       padding: '20px',
//       borderRadius: '12px',
//       boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
//       fontFamily: 'Arial, sans-serif',
//       backgroundColor: '#fff',
//     },
//     section: {
//       marginBottom: '20px',
//     },
//     title: {
//       fontSize: '18px',
//       fontWeight: 'bold',
//       marginBottom: '8px',
//     },
//     mapPlaceholder: {
//       height: '150px',
//       backgroundColor: '#eee',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       color: '#777',
//       borderRadius: '8px',
//     },
//     button: {
//       width: '100%',
//       padding: '12px',
//       backgroundColor: '#007bff',
//       color: 'white',
//       border: 'none',
//       borderRadius: '8px',
//       fontSize: '16px',
//       cursor: 'pointer',
//       transition: 'background-color 0.3s',
//     },
//     buttonHover: {
//       backgroundColor: '#0056b3',
//     },
//   };

//   return (
//     <div style={styles.card}>
//       <div style={styles.section}>
//         <h2 style={styles.title}>Driver Info</h2>
//         <p>Vasudha- 4.9★</p>
//       </div>

//       <div style={styles.section}>
//         <h2 style={styles.title}>Route Map Preview</h2>
//         <div style={styles.mapPlaceholder}>[Map Placeholder]</div>
//       </div>

//       <div style={styles.section}>
//         <h2 style={styles.title}>Time, Fare, Preferences</h2>
//         <p>Pickup: 8:00 AM</p>
        
//         <p>Preferences: No smoking, AC on</p>
//       </div>

//       <button
//         style={styles.button}
//         onMouseOver={(e) => (e.target.style.backgroundColor = styles.buttonHover.backgroundColor)}
//         onMouseOut={(e) => (e.target.style.backgroundColor = styles.button.backgroundColor)}
//       >
//         Request to Join
//       </button>
//     </div>
//   );
// };

// export default RideDetailsCard;







import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/RideDetailsCard.css';

const RideDetailsCard = () => {
  const location = useLocation();
  const [rideData, setRideData] = useState({
    source: 'Vijayawada Railway Station',
    destination: 'Guntur City Center'
  });
  const [requestSent, setRequestSent] = useState(false);

  useEffect(() => {
    if (location.state) {
      setRideData({
        source: location.state.source || rideData.source,
        destination: location.state.destination || rideData.destination
      });
    }
  }, [location.state]);

  const handleRequestJoin = () => {
    setRequestSent(true);
    setTimeout(() => {
      alert('🎉 Request sent to driver! You will be notified shortly.');
      setRequestSent(false);
    }, 1000);
  };

  const driverInfo = {
    name: 'Vasudha',
    rating: 4.9,
    totalRides: 128,
    carModel: 'Hyundai i20',
    carColor: 'White',
    licensePlate: 'AP 16 AB 1234',
    phone: '+91-98765-43210'
  };

  const ridePreferences = {
    pickupTime: '8:00 AM',
    dropTime: '8:45 AM',
    fare: '₹149',
    distance: '35 km',
    duration: '45 mins',
    preferences: ['No smoking', 'AC on', 'Music allowed']
  };

  const currentDate = new Date();
  const formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="ridedetails-page">
      {/* Animated Background */}
      <div className="ridedetails-bg">
        <div className="ridedetails-orb orb1-ridedetails"></div>
        <div className="ridedetails-orb orb2-ridedetails"></div>
        <div className="ridedetails-orb orb3-ridedetails"></div>
      </div>

      {/* Header */}
      <div className="ridedetails-header">
        <Link to="/usercomponent" className="ridedetails-back-btn">← Back</Link>
        <div className="ridedetails-logo">RIDIFY</div>
        <div className="ridedetails-header-time">{formattedTime}</div>
      </div>

      {/* Main Content */}
      <div className="ridedetails-main">
        <div className="ridedetails-container">
          {/* Left Column - Driver & Ride Info */}
          <div className="ridedetails-left">
            {/* Driver Card */}
            <div className="driver-card">
              <div className="driver-header">
                <div className="driver-avatar">
                  <span>👩‍🦰</span>
                  <div className="driver-status online"></div>
                </div>
                <div className="driver-info">
                  <h2 className="driver-name">{driverInfo.name}</h2>
                  <div className="driver-rating">
                    <span className="stars">★★★★★</span>
                    <span className="rating-value">{driverInfo.rating} ★</span>
                  </div>
                  <p className="driver-rides">{driverInfo.totalRides}+ rides completed</p>
                </div>
              </div>
              
              <div className="driver-details">
                <div className="detail-item">
                  <span>🚗</span>
                  <div>
                    <strong>Car Model</strong>
                    <p>{driverInfo.carModel}</p>
                  </div>
                </div>
                <div className="detail-item">
                  <span>🎨</span>
                  <div>
                    <strong>Color</strong>
                    <p>{driverInfo.carColor}</p>
                  </div>
                </div>
                <div className="detail-item">
                  <span>🔢</span>
                  <div>
                    <strong>License Plate</strong>
                    <p>{driverInfo.licensePlate}</p>
                  </div>
                </div>
                <div className="detail-item">
                  <span>📞</span>
                  <div>
                    <strong>Contact</strong>
                    <p>{driverInfo.phone}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Ride Preferences Card */}
            <div className="preferences-card">
              <h3>✨ Ride Preferences</h3>
              <div className="preferences-list">
                {ridePreferences.preferences.map((pref, index) => (
                  <span key={index} className="pref-tag">{pref}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Route & Fare */}
          <div className="ridedetails-right">
            {/* Route Card */}
            <div className="route-card">
              <h3>📍 Your Route</h3>
              <div className="route-path">
                <div className="route-point">
                  <div className="route-dot pickup"></div>
                  <div className="route-location">
                    <span className="route-label">Pickup</span>
                    <span className="route-address">{rideData.source}</span>
                  </div>
                </div>
                <div className="route-line"></div>
                <div className="route-point">
                  <div className="route-dot drop"></div>
                  <div className="route-location">
                    <span className="route-label">Drop</span>
                    <span className="route-address">{rideData.destination}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Preview */}
            <div className="map-preview-card">
              <h3>🗺️ Route Map Preview</h3>
              <div className="map-container">
                <iframe
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=80.60,16.40,80.75,16.55&layer=mapnik&marker=16.50,80.65`}
                  width="100%"
                  height="200"
                  style={{ border: 0, borderRadius: '12px' }}
                  allowFullScreen
                  loading="lazy"
                  title="Route Map"
                ></iframe>
              </div>
              <div className="map-route-summary">
                <span>📏 {ridePreferences.distance}</span>
                <span>⏱️ {ridePreferences.duration}</span>
              </div>
            </div>

            {/* Fare & Time Card */}
            <div className="fare-card">
              <div className="fare-row">
                <span className="fare-label">Pickup Time</span>
                <span className="fare-value">{ridePreferences.pickupTime}</span>
              </div>
              <div className="fare-row">
                <span className="fare-label">Drop Time</span>
                <span className="fare-value">{ridePreferences.dropTime}</span>
              </div>
              <div className="fare-divider"></div>
              <div className="fare-row total">
                <span className="fare-label">Estimated Fare</span>
                <span className="fare-value">{ridePreferences.fare}</span>
              </div>
            </div>

            {/* Request Button */}
            <button 
              className={`request-btn ${requestSent ? 'sent' : ''}`}
              onClick={handleRequestJoin}
              disabled={requestSent}
            >
              {requestSent ? 'Request Sent ✓' : 'Request to Join →'}
            </button>

            {/* Safety Info */}
            <div className="safety-info">
              <span>🛡️</span>
              <div>
                <strong>Safety First</strong>
                <p>All rides are monitored 24/7 for your safety</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="ridedetails-footer">
        <div className="ridedetails-footer-content">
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

export default RideDetailsCard;