
// import { Link} from 'react-router-dom';
// import '../styles/ChooseAction.css';


// const ChooseAction = () => {


//   return (
//     <div className="choose-action-page">
//       <div className="action-container">
//         <h2>Select an action:</h2>

//         <div className="button-group">
//           {/* <button className="action-button" >
//             I want to offer a ride
//           </button> */}


// <div className='action-button'>
//   <Link to='/rideform'> I want to offer a ride</Link> 
// </div>

//           {/* <button className="action-button" >
//             I want to accept a ride
//           </button> */}


// <div className='action-button'>
//   <Link to='/usercomponent'> I want to accept a ride</Link> 
// </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChooseAction;










import { Link } from 'react-router-dom';
import { useState } from 'react';
import '../styles/ChooseAction.css';

const ChooseAction = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const actions = [
    {
      id: 'offer',
      title: 'I want to offer a ride',
      icon: '🚗',
      iconBg: 'linear-gradient(135deg, #ff6b6b, #feca57)',
      description: 'Share your journey, earn money, and meet new people',
      features: ['Earn extra income', 'Choose your route', 'Flexible timing'],
      link: '/rideform',
      color: '#ff6b6b'
    },
    {
      id: 'accept',
      title: 'I want to accept a ride',
      icon: '👤',
      iconBg: 'linear-gradient(135deg, #4ecdc4, #45b7d1)',
      description: 'Find affordable rides, travel comfortably, save money',
      features: ['Save up to 50%', 'Safe & reliable', 'Track your ride'],
      link: '/usercomponent',
      color: '#4ecdc4'
    }
  ];

  const currentDate = new Date();
  const formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const formattedDate = currentDate.toLocaleDateString();

  return (
    <div className="choose-action-page">
      {/* Animated Background */}
      <div className="action-bg">
        <div className="action-orb orb1-action"></div>
        <div className="action-orb orb2-action"></div>
        <div className="action-orb orb3-action"></div>
      </div>

      {/* Header */}
      <div className="action-header">
        <Link to="/ride" className="action-back-btn">← Back to Home</Link>
        <div className="action-logo">RIDIFY</div>
        <div className="action-header-time">
          <span>{formattedTime}</span>
          <span>{formattedDate}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="action-main">
        <div className="action-container">
          <div className="action-title-section">
            <span className="action-badge">🚀 Ready to Ride?</span>
            <h1 className="action-main-title">Select an <span className="highlight">Action</span></h1>
            <p className="action-subtitle">Choose how you want to ride with RIDIFY</p>
          </div>

          <div className="action-cards">
            {actions.map((action) => (
              <div 
                key={action.id}
                className={`action-card ${hoveredCard === action.id ? 'hovered' : ''}`}
                onMouseEnter={() => setHoveredCard(action.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="action-card-glow"></div>
                <div className="action-card-icon" style={{ background: action.iconBg }}>
                  {action.icon}
                </div>
                <h2 className="action-card-title">{action.title}</h2>
                <p className="action-card-desc">{action.description}</p>
                
                <div className="action-features">
                  {action.features.map((feature, idx) => (
                    <div key={idx} className="feature-item">
                      <span>✓</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <Link to={action.link} className="action-card-link">
                  <button className="action-card-btn" style={{ background: action.iconBg }}>
                    Get Started →
                  </button>
                </Link>
              </div>
            ))}
          </div>

          {/* Trust Badges */}
          <div className="action-trust">
            <div className="trust-item-action">
              <span>🔒</span>
              <div>
                <strong>Secure & Safe</strong>
                <p>Your journey is protected</p>
              </div>
            </div>
            <div className="trust-item-action">
              <span>✓</span>
              <div>
                <strong>Verified Riders</strong>
                <p>All users are verified</p>
              </div>
            </div>
            <div className="trust-item-action">
              <span>💳</span>
              <div>
                <strong>Cashless Payments</strong>
                <p>Secure online transactions</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="action-footer">
        <div className="action-footer-content">
          <div className="weather-action">
            <span>🌤️</span>
            <span>34°C</span>
            <span>Partly sunny</span>
          </div>
          <div className="support-action">
            <span>❓ Need help? Call +91-9876543210</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChooseAction;


