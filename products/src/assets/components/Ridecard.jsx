

// import { Link } from 'react-router-dom';
// import '../styles/Ridecard.css';


// const Ridecard = () => {

//   return (
//     <div className="checkout-container">
//       <div className="checkout-left">
//         <h2 className="brand">stripe</h2>
//         <div className="subscription-box">
//           <h2>Templatus</h2>
//           <p className="price">Subscription fee <br /> <span>$96.00 /month</span></p>
//           <hr />
//           <div className="price-details">
//             <p>Platform basic <span>$96.00</span></p>
//             <p>Subtotal <span>$96.00</span></p>
//             <p>Tax <span>$0.00</span></p>
//             <hr />
//             <p className="total">Total due today <span>$96.00</span></p>
//           </div>
//         </div>
//       </div>
//       <div className="checkout-right">
//         <h2>Contact Information</h2>
//         <input type="email" placeholder="Email" className="input-field" />
//         <h2>Payment Method</h2>
//         <input type="text" placeholder="Card number" className="input-field" />
//         <div className="card-details">
//           <input type="text" placeholder="MM / YY" className="input-field small" />
//           <input type="text" placeholder="CVC" className="input-field small" />
//         </div>
//         <input type="text" placeholder="Cardholder name" className="input-field" />
//         <select className="input-field">
//           <option>Nigeria</option>
//           <option>United States</option>
//           <option>India</option>
//         </select>
//         <input type="text" placeholder="Address line 1" className="input-field" />
//         <input type="text" placeholder="Address line 2" className="input-field" />
//         <div className="location-details">
//           <input type="text" placeholder="State" className="input-field small" />
//           <input type="text" placeholder="City" className="input-field small" />
//           <input type="text" placeholder="Postal code" className="input-field small" />
//         </div>
        
//         <button className="subscribe-btn" >
//  <Link to='/ridetransactionsuccess'>Submit</Link>
//         </button>


         
                  
              
//       </div>
//     </div>
//   )
// }

// export default Ridecard;







import { Link } from 'react-router-dom';
import { useState } from 'react';
import '../styles/Ridecard.css';

const Ridecard = () => {
  const [formData, setFormData] = useState({
    email: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
    cardholderName: '',
    country: 'India',
    addressLine1: '',
    addressLine2: '',
    state: '',
    city: '',
    postalCode: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  const handleCardNumber = (e) => {
    const formatted = formatCardNumber(e.target.value);
    setFormData({ ...formData, cardNumber: formatted });
  };

  const handleExpiry = (e) => {
    let value = e.target.value.replace(/\//g, '').replace(/\s+/g, '');
    if (value.length >= 2) {
      value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    setFormData({ ...formData, expiry: value });
  };

  const currentDate = new Date();
  const formattedDate = currentDate.toLocaleDateString();
  const formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="card-payment-page">
      {/* Background */}
      <div className="card-bg">
        <div className="bg-pattern"></div>
      </div>

      <div className="card-container">
        {/* Header */}
        <div className="card-header">
          <Link to="/ridepayment" className="back-arrow">← Back</Link>
          <div className="header-brand">
            <span className="brand-icon">💳</span>
            <span className="brand-name">RIDIFY</span>
          </div>
          <div className="header-time">
            <span>{formattedTime}</span>
            <span>{formattedDate}</span>
          </div>
        </div>

        <div className="card-main-grid">
          {/* Left Side - Order Summary */}
          <div className="order-summary">
            <div className="summary-card">
              <div className="summary-header">
                <div className="stripe-icon">⚡</div>
                <h3>Order Summary</h3>
              </div>
              
              <div className="ride-detail">
                <div className="ride-icon">🚗</div>
                <div className="ride-infoo">
                  <h4>Bike Ride</h4>
                  <p>Vijayawada → Guntur</p>
                  <span>35 km • 45 mins</span>
                </div>
                <div className="ride-price">₹299</div>
              </div>

              <div className="price-breakdown">
                <div className="price-row">
                  <span>Platform basic</span>
                  <span>₹299.00</span>
                </div>
                <div className="price-row">
                  <span>Subtotal</span>
                  <span>₹299.00</span>
                </div>
                <div className="price-row">
                  <span>Tax (GST)</span>
                  <span>₹0.00</span>
                </div>
                <div className="price-divider"></div>
                <div className="price-row total">
                  <span>Total due today</span>
                  <span>₹299.00</span>
                </div>
              </div>

              <div className="secure-badge">
                <span>🔒</span>
                <div>
                  <strong>Secure Payment</strong>
                  <p>Your info is protected</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Payment Form */}
          <div className="payment-form-section">
            <div className="form-card">
              <h2 className="form-title">Complete Payment</h2>
              <p className="form-subtitle">Enter your card details to complete the transaction</p>

              {/* Email */}
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <h3 className="section-subtitle">Payment Method</h3>

              {/* Card Number */}
              <div className="form-group">
                <label>Card Number</label>
                <div className="card-input-wrapper">
                  <input
                    type="text"
                    name="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    value={formData.cardNumber}
                    onChange={handleCardNumber}
                    className="form-input card-number-input"
                    maxLength="19"
                  />
                  <div className="card-icons">
                    <span>💳</span>
                    <span>🔒</span>
                  </div>
                </div>
              </div>

              {/* Expiry & CVC */}
              <div className="form-row">
                <div className="form-group half">
                  <label>Expiry Date</label>
                  <input
                    type="text"
                    name="expiry"
                    placeholder="MM/YY"
                    value={formData.expiry}
                    onChange={handleExpiry}
                    className="form-input"
                    maxLength="5"
                  />
                </div>
                <div className="form-group half">
                  <label>CVC</label>
                  <input
                    type="text"
                    name="cvc"
                    placeholder="123"
                    value={formData.cvc}
                    onChange={handleChange}
                    className="form-input"
                    maxLength="4"
                  />
                </div>
              </div>

              {/* Cardholder Name */}
              <div className="form-group">
                <label>Cardholder Name</label>
                <input
                  type="text"
                  name="cardholderName"
                  placeholder="Name on card"
                  value={formData.cardholderName}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              {/* Country */}
              <div className="form-group">
                <label>Country</label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option>India</option>
                  <option>United States</option>
                  <option>United Kingdom</option>
                  <option>Canada</option>
                  <option>Australia</option>
                </select>
              </div>

              {/* Address */}
              <div className="form-group">
                <label>Address Line 1</label>
                <input
                  type="text"
                  name="addressLine1"
                  placeholder="Street address"
                  value={formData.addressLine1}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label>Address Line 2 (Optional)</label>
                <input
                  type="text"
                  name="addressLine2"
                  placeholder="Apartment, suite, etc."
                  value={formData.addressLine2}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              {/* Location Details */}
              <div className="form-row">
                <div className="form-group half">
                  <label>State</label>
                  <input
                    type="text"
                    name="state"
                    placeholder="State"
                    value={formData.state}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
                <div className="form-group half">
                  <label>City</label>
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Postal Code</label>
                <input
                  type="text"
                  name="postalCode"
                  placeholder="Postal code"
                  value={formData.postalCode}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              {/* Submit Button */}
              <Link to='/ridetransactionsuccess' className="submit-link">
                <button className="submit-btn">
                  Pay ₹299 <span>→</span>
                </button>
              </Link>

              {/* Weather & Info */}
              <div className="payment-footer-info">
                <div className="weather-info-small">
                  <span>🌤️</span>
                  <span>35°C</span>
                  <span>Partly sunny</span>
                </div>
                <div className="secure-footer">
                  <span>🔒</span>
                  <span>SSL Secure</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ridecard;