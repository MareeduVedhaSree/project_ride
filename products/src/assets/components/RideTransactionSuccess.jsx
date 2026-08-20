

// import '../styles/RideTransactionSuccess.css';
// const RideTransactionSuccess = () => {
//   return (
//     <div className="transaction-container">
//        {/* <div className="success-icon">✅</div> */}
//        <div className="success-icon">Done</div>
//       <p className="message">Transaction Successful</p>
//     </div>
//   )
// }
// export default RideTransactionSuccess;






import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import '../styles/RideTransactionSuccess.css';

const RideTransactionSuccess = () => {
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const currentDate = new Date();
  const formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const formattedDate = currentDate.toLocaleDateString('en-GB');

  return (
    <div className="success-website">
      {/* Animated Background */}
      <div className="success-website-bg">
        <div className="confetti-website"></div>
        <div className="confetti-website"></div>
        <div className="confetti-website"></div>
        <div className="confetti-website"></div>
        <div className="confetti-website"></div>
        <div className="confetti-website"></div>
        <div className="bg-glow-website"></div>
      </div>

      {/* Top Navigation Bar */}
      <div className="top-nav-website">
        <div className="nav-container">
          <Link to="/" className="logo-website">RIDIFY</Link>
          <div className="nav-links-website">
            <Link to="/">Home</Link>
            <Link to="/ride">Ride</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/support">Support</Link>
          </div>
          <div className="nav-right-website">
            <span className="time-website">{formattedTime}</span>
            <span className="date-website">{formattedDate}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="success-website-main">
        <div className="success-website-container">
          {/* Left Column - Success Animation & Message */}
          <div className="success-left">
            <div className="success-animation-website">
              <div className="circle-bg-website">
                <svg className="checkmark-website" viewBox="0 0 52 52">
                  <circle cx="26" cy="26" r="25" fill="none" className="checkmark-circle-website" />
                  <path fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" className="checkmark-check-website" />
                </svg>
              </div>
            </div>
            <h1 className="success-title-website">Payment Successful!</h1>
            <p className="success-message-website">Your transaction has been completed successfully</p>
            
            <div className="transaction-id-website">
              <span>Transaction ID:</span>
              <strong>RIDFY-2025-0423-8A7F92B</strong>
            </div>

            <div className="action-buttons-website">
              <Link to="/">
                <button className="btn-primary-website">🏠 Go to Dashboard</button>
              </Link>
              <Link to="/rides">
                <button className="btn-secondary-website">📋 View My Rides</button>
              </Link>
              <Link to="/ridebook">
                <button className="btn-outline-website">🚗 Book Another Ride</button>
              </Link>
            </div>

            <div className="auto-redirect-website">
              <p>Redirecting to dashboard in <span className="countdown-website">{countdown}</span> seconds</p>
              <div className="progress-bar-website">
                <div className="progress-fill-website" style={{ width: `${(5 - countdown) * 20}%` }}></div>
              </div>
            </div>
          </div>

          {/* Right Column - Transaction Details */}
          <div className="success-right">
            <div className="summary-card-website">
              <h3 className="summary-title">Transaction Summary</h3>
              
              <div className="ride-summary-website">
                <div className="ride-header">
                  <span className="ride-icon-website">🚗</span>
                  <div>
                    <h4>Bike Ride</h4>
                    <p>Vijayawada → Guntur</p>
                  </div>
                  <span className="ride-amount-website">₹299</span>
                </div>
                <div className="ride-meta-website">
                  <span>📏 35 km</span>
                  <span>⏱️ 45 mins</span>
                  <span>⭐ 4.8 rating</span>
                </div>
              </div>

              <div className="details-list-website">
                <div className="detail-item-website">
                  <span className="detail-label">Payment Method</span>
                  <span className="detail-value">💳 Credit Card (•••• 4832)</span>
                </div>
                <div className="detail-item-website">
                  <span className="detail-label">Payment Date</span>
                  <span className="detail-value">{formattedDate} at {formattedTime}</span>
                </div>
                <div className="detail-item-website">
                  <span className="detail-label">Order ID</span>
                  <span className="detail-value">#RID-2025-0423-001</span>
                </div>
                <div className="detail-item-website">
                  <span className="detail-label">Payment Status</span>
                  <span className="detail-value status">✓ Completed</span>
                </div>
              </div>

              <div className="price-breakdown-website">
                <div className="price-row-website">
                  <span>Base Fare</span>
                  <span>₹249.00</span>
                </div>
                <div className="price-row-website">
                  <span>Distance Charge</span>
                  <span>₹50.00</span>
                </div>
                <div className="price-row-website">
                  <span>GST (5%)</span>
                  <span>₹0.00</span>
                </div>
                <div className="price-divider-website"></div>
                <div className="price-row-website total">
                  <span>Total Paid</span>
                  <span>₹299.00</span>
                </div>
              </div>

              <div className="support-card-website">
                <div className="support-icon">💬</div>
                <div className="support-text">
                  <strong>Need help?</strong>
                  <p>Contact our support team 24/7</p>
                </div>
                <button className="support-btn">Chat Now →</button>
              </div>
            </div>

            {/* Weather & Info Bar */}
            <div className="info-bar-website">
              <div className="weather-website">
                <span>🌤️</span>
                <span>34°C</span>
                <span>Partly sunny</span>
              </div>
              <div className="location-website">
                <span>📍 Vijayawada, IN</span>
              </div>
              <div className="secure-website">
                <span>🔒</span>
                <span>Secure Transaction</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer-website">
        <div className="footer-container">
          <div className="footer-copyright">© 2025 RIDIFY. All rights reserved.</div>
          <div className="footer-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/refund">Refund Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RideTransactionSuccess;