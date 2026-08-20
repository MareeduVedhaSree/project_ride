
// import { Link} from 'react-router-dom';
// import React, { useState } from 'react';

// import '../styles/UserComponent.css';

// const UserComponent = ({ onSubmit }) => {
//   const [source, setSource] = useState('');
//   const [destination, setDestination] = useState('');

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onSubmit(source, destination);
//   };

//   return (
//     <div className="user-component-container">
//       <h2>Enter Your Route</h2>
//       <form onSubmit={handleSubmit}>
//         <div className="form-group">
//           <label>Source</label>
//           <input 
//             placeholder="Starting point" 
//             value={source} 
//             onChange={(e) => setSource(e.target.value)} 
//             required 
//           />
//         </div>
        
//         <div className="form-group">
//           <label>Destination</label>
//           <input 
//             placeholder="Destination" 
//             value={destination} 
//             onChange={(e) => setDestination(e.target.value)} 
//             required 
//           />
//         </div>
        

//      <Link to='/ridedetailscard'><button>Find Drivers</button></Link> 
//         {/* <button type="submit">Find Drivers</button> */}
//       </form>
//     </div>
//   );
// };

// export default UserComponent;


import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/UserComponent.css';

const UserComponent = ({ onSubmit }) => {
  const navigate = useNavigate();
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (source && destination) {
      setIsLoading(true);
      // Simulate loading
      setTimeout(() => {
        if (onSubmit) {
          onSubmit(source, destination);
        }
        navigate('/ridedetailscard', { 
          state: { 
            source: source, 
            destination: destination 
          } 
        });
        setIsLoading(false);
      }, 500);
    }
  };

  const currentDate = new Date();
  const formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const formattedDate = currentDate.toLocaleDateString();

  return (
    <div className="usercomponent-page">
      {/* Animated Background */}
      <div className="usercomponent-bg">
        <div className="usercomponent-orb orb1-usercomponent"></div>
        <div className="usercomponent-orb orb2-usercomponent"></div>
        <div className="usercomponent-orb orb3-usercomponent"></div>
      </div>

      {/* Header */}
      <div className="usercomponent-header">
        <Link to="/chooseaction" className="usercomponent-back-btn">← Back</Link>
        <div className="usercomponent-logo">RIDIFY</div>
        <div className="usercomponent-header-time">
          <span>{formattedTime}</span>
          <span>{formattedDate}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="usercomponent-main">
        <div className="usercomponent-container">
          <div className="usercomponent-left">
            {/* Form Card */}
            <div className="usercomponent-card">
              <div className="usercomponent-title-section">
                <span className="usercomponent-badge">🔍 Find a Ride</span>
                <h1 className="usercomponent-title">Enter Your <span className="highlight">Route</span></h1>
                <p className="usercomponent-subtitle">Get matched with nearby drivers going your way</p>
              </div>

              <form onSubmit={handleSubmit} className="usercomponent-form">
                <div className="usercomponent-form-group">
                  <label>
                    <span className="label-icon">📍</span>
                    Starting Point
                  </label>
                  <div className="input-wrapper">
                    <input 
                      type="text"
                      placeholder="Enter your pickup location" 
                      value={source} 
                      onChange={(e) => setSource(e.target.value)} 
                      required 
                    />
                  </div>
                </div>
                
                <div className="usercomponent-form-group">
                  <label>
                    <span className="label-icon">🎯</span>
                    Destination
                  </label>
                  <div className="input-wrapper">
                    <input 
                      type="text"
                      placeholder="Enter your destination" 
                      value={destination} 
                      onChange={(e) => setDestination(e.target.value)} 
                      required 
                    />
                  </div>
                </div>

                <button type="submit" className="usercomponent-submit-btn" disabled={isLoading}>
                  {isLoading ? 'Finding Drivers...' : 'Find Drivers →'}
                </button>
              </form>

              <div className="usercomponent-info">
                <div className="info-item">
                  <span>✓</span>
                  <span>Compare driver prices</span>
                </div>
                <div className="info-item">
                  <span>✓</span>
                  <span>Choose your preferred driver</span>
                </div>
                <div className="info-item">
                  <span>✓</span>
                  <span>Safe & verified riders</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Info Cards */}
          <div className="usercomponent-right">
            {/* How it Works */}
            <div className="usercomponent-how-card">
              <h3>📋 How it Works</h3>
              <div className="steps-list">
                <div className="step-item">
                  <div className="step-number">1</div>
                  <div className="step-text">
                    <strong>Enter your route</strong>
                    <p>Tell us where you want to go</p>
                  </div>
                </div>
                <div className="step-item">
                  <div className="step-number">2</div>
                  <div className="step-text">
                    <strong>Find available drivers</strong>
                    <p>We'll show drivers going your way</p>
                  </div>
                </div>
                <div className="step-item">
                  <div className="step-number">3</div>
                  <div className="step-text">
                    <strong>Choose your ride</strong>
                    <p>Select the best option for you</p>
                  </div>
                </div>
                <div className="step-item">
                  <div className="step-number">4</div>
                  <div className="step-text">
                    <strong>Enjoy your journey</strong>
                    <p>Ride safely to your destination</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Popular Routes */}
            <div className="usercomponent-popular-card">
              <h4>🔥 Popular Routes Today</h4>
              <div className="popular-list">
                <div className="popular-item" onClick={() => {
                  setSource("Vijayawada Railway Station");
                  setDestination("Guntur City Center");
                }}>
                  <span>🚂 Vijayawada → Guntur</span>
                  <span>~45 mins</span>
                </div>
                <div className="popular-item" onClick={() => {
                  setSource("City Center");
                  setDestination("Airport");
                }}>
                  <span>🏙️ City Center → Airport</span>
                  <span>~30 mins</span>
                </div>
                <div className="popular-item" onClick={() => {
                  setSource("Benz Circle");
                  setDestination("Patamata");
                }}>
                  <span>🔄 Benz Circle → Patamata</span>
                  <span>~20 mins</span>
                </div>
              </div>
            </div>

            {/* Weather Card */}
            <div className="usercomponent-weather-card">
              <div className="weather-icon">🌤️</div>
              <div className="weather-info">
                <div className="weather-temp">35°C</div>
                <div className="weather-condition">Partly sunny</div>
              </div>
              <div className="weather-location">📍 Vijayawada, IN</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="usercomponent-footer">
        <div className="usercomponent-footer-content">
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

export default UserComponent;