
// import { useNavigate } from 'react-router-dom';
// import '../styles/Rideprofile.css';

// const Rideprofile = () => {
//   const navigate = useNavigate();

//   const menuItems = [
//     { icon: '❤️', text: 'Favourites' },
//     { icon: '⬇️', text: 'Downloads' },
//     { icon: '🌐', text: 'Languages' },
//     { icon: '📍', text: 'Location' },
//     { icon: '💎', text: 'Subscription' },
//     { icon: '🖥️', text: 'Display' },
//     { icon: '🗑️', text: 'Clear Cache' },
//     { icon: '📜', text: 'Clear History' }
//   ];

//   return (
//     <div className="profile-container">
//       {/* Background */}
//       <div className="profile-bg">
//         <img src="/images/login-bg.jpg" alt="Background" className="bg-image" />
//         <div className="bg-overlay"></div>
//       </div>

//       {/* Content */}
//       <div className="profile-content">
//         {/* Header */}
//         <div className="profile-header">
//           <button className="back-btn" onClick={() => navigate(-1)}>←</button>
//           <h1 className="profile-title">My Profile</h1>
//           <div className="datetime">
//             <div>07:53 PM</div>
//             <div className="date">04-05-2026</div>
//           </div>
//         </div>

//         {/* Profile Card */}
//         <div className="profile-card">
//           {/* User Image */}
//           <div className="user-image">
//             <div className="avatar">
//               <img src="/images/avatar.png" alt="Profile" />
//               <button className="edit-btn">✎</button>
//             </div>
//           </div>

//           {/* User Info */}
//           <div className="user-info">
//             <h2>Sabrina Aryan</h2>
//             <p>SabrinaAry208@gmail.com</p>
//             <button className="edit-profile-btn">Edit Profile</button>
//           </div>

//           {/* Menu List */}
//           <div className="menu-list">
//             {menuItems.map((item, index) => (
//               <div key={index} className="menu-item">
//                 <span className="menu-icon">{item.icon}</span>
//                 <span className="menu-text">{item.text}</span>
//                 <span className="menu-arrow">›</span>
//               </div>
//             ))}
//           </div>

//           {/* Logout Button */}
//           <button className="logout-btn" onClick={() => navigate('/login')}>
//             Log Out
//           </button>

//           {/* App Version */}
//           <div className="app-version">App Version 2.3</div>
//         </div>

//         {/* Bottom Info Bar */}
//         <div className="bottom-bar">
//           <div className="weather-info">
//             <span>32°C</span>
//             <span>Mostly clear</span>
//           </div>
//           <div className="language-info">
//             <span>ENG</span>
//             <span>21%</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Rideprofile;







import { useNavigate } from 'react-router-dom';
import '../styles/Rideprofile.css';

const Rideprofile = () => {
  const navigate = useNavigate();

  return (
    <div className="profile-website">
      {/* Header */}
      <div className="website-header">
        <div className="header-left">
          <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
        </div>
        <div className="header-center">
          <h1 className="logo">RIDIFY</h1>
        </div>
        <div className="header-right">
          <button className="notify-icon">🔔</button>
        </div>
      </div>

      <div className="website-content">
        {/* Hero/Profile Banner */}
        <div className="profile-banner">
          <div className="banner-content">
            <div className="profile-main">
              <div className="avatar-container">
                <img src="/images/avatar.png" alt="Profile" className="profile-img" />
                <button className="edit-avatar">✎</button>
              </div>
              <div className="profile-info-banner">
                <h2>Sasikumar</h2>
                <div className="rating-banner">
                  <span className="stars">★★★★★</span>
                  <span className="rating-num">4.8</span>
                </div>
                <div className="action-buttons">
                  <button className="doc-btn">📄 Documents</button>
                  <button className="sett-btn">⚙️ Sett</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-container">
          <div className="stat-box">
            <span className="stat-icon">🚗</span>
            <div>
              <h3>128</h3>
              <p>Total Rides</p>
            </div>
          </div>
          <div className="stat-box">
            <span className="stat-icon">⭐</span>
            <div>
              <h3>4.8</h3>
              <p>Rating</p>
            </div>
          </div>
          <div className="stat-box">
            <span className="stat-icon">💰</span>
            <div>
              <h3>$1,280</h3>
              <p>Earnings</p>
            </div>
          </div>
          <div className="stat-box">
            <span className="stat-icon">🎁</span>
            <div>
              <h3>12</h3>
              <p>Referrals</p>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="two-columns">
          {/* Left Column */}
          <div className="left-column">
            {/* Personal Details */}
            <div className="info-card">
              <h3 className="card-title">Personal Details</h3>
              <div className="info-row">
                <span className="info-label">Contact No.</span>
                <span className="info-value">+91-9080701237</span>
              </div>
              <div className="info-row">
                <span className="info-label">Gender</span>
                <span className="info-value">Male</span>
              </div>
              <div className="info-row">
                <span className="info-label">Home Address</span>
                <span className="info-value">E405, Block 20, Suncity Apartment, Bellandur, Bangalore - 560102</span>
              </div>
              <div className="info-row">
                <span className="info-label">Languages known</span>
                <span className="info-value">Hindi, English, Tamil</span>
              </div>
              <button className="edit-details">Edit Details →</button>
            </div>

            {/* Shortcuts */}
            <div className="info-card">
              <h3 className="card-title">Quick Shortcuts</h3>
              <div className="shortcut-list">
                <div className="shortcut" onClick={() => navigate('/ride-booking')}>
                  <span>📋</span>
                  <span>My Route Booking</span>
                </div>
                <div className="shortcut" onClick={() => navigate('/auto-accept')}>
                  <span>⚡</span>
                  <span>Auto accept orders</span>
                </div>
                <div className="shortcut" onClick={() => navigate('/saved-places')}>
                  <span>📍</span>
                  <span>Saved Places</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="right-column">
            {/* Menu Grid */}
            <div className="info-card">
              <h3 className="card-title">Quick Menu</h3>
              <div className="menu-website-grid">
                <div className="menu-website-item">
                  <span>💰</span>
                  <span>Earnings/ Redeem</span>
                </div>
                <div className="menu-website-item">
                  <span>🎁</span>
                  <span>Incentives</span>
                </div>
                <div className="menu-website-item">
                  <span>📊</span>
                  <span>Slab</span>
                </div>
                <div className="menu-website-item">
                  <span>👥</span>
                  <span>Refer a friend</span>
                </div>
                <div className="menu-website-item">
                  <span>🛡️</span>
                  <span>Insurance</span>
                </div>
                <div className="menu-website-item">
                  <span>❓</span>
                  <span>Help Center</span>
                </div>
                <div className="menu-website-item">
                  <span>⚙️</span>
                  <span>Settings</span>
                </div>
                <div className="menu-website-item">
                  <span>📜</span>
                  <span>Ride History</span>
                </div>
              </div>
            </div>

            {/* Y's Earnings Locations */}
            <div className="info-card">
              <h3 className="card-title">Y's Earnings Locations</h3>
              <div className="location-list">
                <div className="location-item">📍 Cessna Business Park</div>
                <div className="location-item">📍 State Bat</div>
                <div className="location-item">📍 Police Park</div>
                <div className="location-item">📍 KSRP Library</div>
                <div className="location-item">📍 Vonde Marga</div>
              </div>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="info-banner-website">
          <div className="banner-text">
            <span>📢 Want to know your next order time?</span>
            <button className="tap-know-btn">Tap to know →</button>
          </div>
        </div>

        {/* Recent Rides */}
        <div className="recent-rides-card">
          <div className="recent-header">
            <h3>Recent Rides</h3>
            <button onClick={() => navigate('/all-rides')}>View All →</button>
          </div>
          <div className="rides-list">
            <div className="ride-item">
              <div className="ride-icon">🏠</div>
              <div className="ride-details">
                <div className="ride-route">Home → Airport</div>
                <div className="ride-date">Today, 2:30 PM</div>
              </div>
              <div className="ride-amount">$24.50</div>
              <span className="ride-status completed">Completed</span>
            </div>
            <div className="ride-item">
              <div className="ride-icon">🏢</div>
              <div className="ride-details">
                <div className="ride-route">Office → Mall</div>
                <div className="ride-date">Yesterday, 9:15 AM</div>
              </div>
              <div className="ride-amount">$18.00</div>
              <span className="ride-status completed">Completed</span>
            </div>
            <div className="ride-item">
              <div className="ride-icon">🎬</div>
              <div className="ride-details">
                <div className="ride-route">Cinema → Home</div>
                <div className="ride-date">Apr 28, 10:30 PM</div>
              </div>
              <div className="ride-amount">$32.00</div>
              <span className="ride-status completed">Completed</span>
            </div>
          </div>
        </div>

        {/* Logout & Version */}
        <div className="footer-section">
          <button className="logout-website" onClick={() => navigate('/login')}>
            Log Out
          </button>
          <div className="version">App Version 2.3 | © 2024 RIDIFY</div>
        </div>
      </div>
    </div>
  );
};

export default Rideprofile;