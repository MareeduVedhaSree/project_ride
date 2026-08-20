

// import { Link } from 'react-router-dom';
// import '../styles/Ridepayment.css';



// const Ridepayment = () => {
  
//   return (
//     <div className="container">
//     <div className="header">
//       {/* <h1>11.11</h1><br /> */}
//       <h2>Payment Method</h2><br />
//       {/* <p>Buy pass & save up to $168 on auto rides</p><br /> */}
//     </div>
//     <div className="payment-methods">
//       <div className="method">



//   <div className="method">
//          <Link to='/ridecard'> <a href="#" >
//             <i className="fas fa-credit-card"></i>CREDIT
//           </a>
//           </Link>
                           
//         </div>

// <div className="method">
//   <a href="#" >
//     <i className="fas fa-credit-card"></i>DEBIT
//   </a>
// </div>

//       <a href="#"><i className="fas fa-wallet"></i> Radifiy Wallet</a>
//         <button>ADD MONEY</button>
//       </div>

    
      
//  <div className="method">
//          <Link to='/ridephonepay'> <a href="#" >
//             <i className="fas fa-qrcode"></i>UPI
//           </a>
//           </Link>
                           
//         </div>

//       <div className="method">
//         <a href="#"><i className="fab fa-google"></i> GPay</a>
//       </div>
      
//       <div className="method">
//         <a href="#"><i className="fab fa-phoenix-framework"></i> PhonePe</a>
//       </div>

      
//     </div>
//   </div>

  
//   );
// }

// export default Ridepayment;








import { Link } from 'react-router-dom';
import { useState } from 'react';
import '../styles/Ridepayment.css';

const Ridepayment = () => {
  const [selectedMethod, setSelectedMethod] = useState('credit');
  const [hoveredCard, setHoveredCard] = useState(null);

  const paymentMethods = [
    { 
      id: 'credit', 
      name: 'Credit Card', 
      icon: '💳', 
      gradient: 'linear-gradient(135deg, #667eea, #764ba2)',
      bg: 'premium-card',
      cards: ['Visa', 'Mastercard', 'Amex']
    },
    { 
      id: 'debit', 
      name: 'Debit Card', 
      icon: '💎', 
      gradient: 'linear-gradient(135deg, #f093fb, #f5576c)',
      bg: 'premium-card',
      cards: ['Visa', 'Mastercard', 'Rupay']
    },
    { 
      id: 'upi', 
      name: 'UPI', 
      icon: '📱', 
      gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)',
      bg: 'premium-card',
      cards: ['GPay', 'PhonePe', 'Paytm']
    },
    { 
      id: 'wallet', 
      name: 'Digital Wallet', 
      icon: '👛', 
      gradient: 'linear-gradient(135deg, #43e97b, #38f9d7)',
      bg: 'premium-card',
      cards: ['Amazon Pay', 'Mobikwik', 'Freecharge']
    },
    { 
      id: 'netbanking', 
      name: 'Net Banking', 
      icon: '🏦', 
      gradient: 'linear-gradient(135deg, #fa709a, #fee140)',
      bg: 'premium-card',
      cards: ['SBI', 'HDFC', 'ICICI', 'Axis']
    }
  ];

  const currentDate = new Date();
  const formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="payment-unique">
      {/* Animated Background */}
      <div className="animated-bg">
        <div className="gradient-orb orb1"></div>
        <div className="gradient-orb orb2"></div>
        <div className="gradient-orb orb3"></div>
      </div>

      <div className="unique-container">
        {/* Glass Header */}
        <header className="glass-header">
          <Link to="/rideprepayement" className="glass-btn">
            <span>←</span> Back
          </Link>
          <div className="brand-wrapper">
            <div className="brand-icon">⚡</div>
            <h1 className="brand-name">RIDIFY</h1>
          </div>
          <div className="header-right">
            <div className="time-chip">{formattedTime}</div>
            <div className="help-chip">?</div>
          </div>
        </header>

        {/* Hero Section */}
        <div className="payment-hero">
          <div className="amount-preview">
            <p className="preview-label">Total Payment</p>
            <div className="preview-amount">
              <span className="currency">₹</span>
              <span className="amount">299</span>
            </div>
            <div className="ride-badge">
              <span>🚗 Bike Ride</span>
              <span>•</span>
              <span>35 km</span>
              <span>•</span>
              <span>45 mins</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="unique-main">
          {/* Left - Payment Methods */}
          <div className="methods-section">
            <h2 className="section-heading">
              <span className="heading-dot"></span>
              Choose Payment Method
            </h2>
            
            <div className="payment-grid-unique">
              {paymentMethods.map((method) => (
                <div 
                  key={method.id}
                  className={`payment-premium-card ${selectedMethod === method.id ? 'active' : ''}`}
                  onMouseEnter={() => setHoveredCard(method.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => setSelectedMethod(method.id)}
                >
                  <div className="card-glow"></div>
                  <div className="card-front">
                    <div className="card-icon" style={{ background: method.gradient }}>
                      {method.icon}
                    </div>
                    <div className="card-info">
                      <h3>{method.name}</h3>
                      <p>Secure & Instant</p>
                    </div>
                    <div className="card-check">
                      {selectedMethod === method.id && <span>✓</span>}
                    </div>
                  </div>
                  
                  {hoveredCard === method.id && (
                    <div className="card-expand">
                      <div className="card-logos-unique">
                        {method.cards.map((card, idx) => (
                          <span key={idx} className="logo-pill">{card}</span>
                        ))}
                      </div>
                      <Link to={method.id === 'credit' || method.id === 'debit' ? '/ridecard' : '/ridephonepay'}>
                        <button className="pay-now-btn">
                          Pay ₹299 <span>→</span>
                        </button>
                      </Link>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right - Premium Sidebar */}
          <div className="premium-sidebar">
            {/* Wallet Card */}
            <div className="wallet-premium">
              <div className="wallet-glow"></div>
              <div className="wallet-header">
                <span className="wallet-icon">👛</span>
                <span className="wallet-title">Ridify Wallet</span>
              </div>
              <div className="wallet-balance-premium">
                <span className="balance-label">Available Balance</span>
                <span className="balance-amount">₹2,450</span>
              </div>
              <button className="add-money-premium">
                + Add Money
              </button>
            </div>

            {/* Offer Carousel */}
            <div className="offers-premium">
              <h3 className="offers-title">🎁 Hot Offers</h3>
              <div className="offer-list">
                <div className="offer-item">
                  <div className="offer-icon">🚀</div>
                  <div className="offer-details">
                    <strong>FIRSTRIDE</strong>
                    <p>50% off up to ₹100</p>
                  </div>
                  <button className="copy-code">Copy</button>
                </div>
                <div className="offer-item">
                  <div className="offer-icon">💰</div>
                  <div className="offer-details">
                    <strong>WELCOME200</strong>
                    <p>Flat ₹200 off</p>
                  </div>
                  <button className="copy-code">Copy</button>
                </div>
                <div className="offer-item">
                  <div className="offer-icon">⭐</div>
                  <div className="offer-details">
                    <strong>RIDIFY10</strong>
                    <p>10% cashback</p>
                  </div>
                  <button className="copy-code">Copy</button>
                </div>
              </div>
            </div>

            {/* Weather Widget */}
            <div className="weather-premium">
              <div className="weather-bg"></div>
              <div className="weather-content">
                <div className="weather-main">
                  <span className="weather-icon">🌤️</span>
                  <div className="weather-temp">
                    <span className="temp-value">34°</span>
                    <span className="temp-condition">Mostly sunny</span>
                  </div>
                </div>
                <div className="weather-location">
                  <span>📍 Vijayawada, IN</span>
                </div>
              </div>
            </div>

            {/* Security Badge */}
            <div className="security-premium">
              <div className="secure-icon">🔒</div>
              <div className="secure-texts">
                <strong>100% Secure Payment</strong>
                <p>Your data is encrypted and safe</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="unique-bottom">
          <div className="bottom-links-unique">
            <Link to="/">Home</Link>
            <Link to="/rides">Rides</Link>
            <Link to="/wallet">Wallet</Link>
            <Link to="/support">Support</Link>
          </div>
          <div className="copyright-unique">
            © 2025 RIDIFY — All rights reserved
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ridepayment;










