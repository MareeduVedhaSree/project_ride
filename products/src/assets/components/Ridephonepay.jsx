
// import { Link } from 'react-router-dom';
// import '../styles/Ridephonepay.css';
// const Ridephonepay = () => {
//     return (
//       <div>
//         <div className="qr-container">
//         <div className="qr-header">
  
//         <h1>Pay through UPI QR Code</h1>
  
//         <div className="qr-image">
//         <img src="/images/qr image.png" alt='error' height={"150px"} width={"150px"}></img>
//         </div>
  
//         <div className="qr-text">
//             <strong>Scan and Pay</strong>
//             <p>Scan the QR code using any UPI app on your phone</p>
//             </div>
         
//         </div>
//         </div>
  
//         <div className="payment-container">
  
//           <h2>Enter UPI ID / Mobile No</h2>
  
//           <div  className="input-field">
//           <input type="text" placeholder="example@upi or mobile number"/><br /><br />
//           <a href="#" className="verify-link">Verify VPA</a>
  
//           <p className="privacy-text">
//           I agree with the <a href="#">Privacy Policy</a> by proceeding with this payment.
//         </p>
  
//         <div className="amount-text">INR 1750.00 <span>(Total Amount Payable)</span></div><br /><br />
  
//         <div className="pay-button">
//                <Link to='/ridetransactionsuccess'><button>Make Payment</button></Link> 
      
//         <button>Cancel</button>
//         </div>
        
//         </div>
         
//         </div>
        
//       </div>
//     )
//   }
  
//   export default Ridephonepay
  







import { Link } from 'react-router-dom';
import { useState } from 'react';
import '../styles/Ridephonepay.css';

const Ridephonepay = () => {
  const [upiId, setUpiId] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleVerify = () => {
    if (upiId.trim()) {
      setIsVerified(true);
      alert('UPI ID verified successfully!');
    } else {
      alert('Please enter a valid UPI ID or mobile number');
    }
  };

  const currentDate = new Date();
  const formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const formattedDate = currentDate.toLocaleDateString();

  return (
    <div className="phonepay-page">
      {/* Background */}
      <div className="phonepay-bg">
        <div className="bg-pattern-phonepay"></div>
      </div>

      <div className="phonepay-container">
        {/* Header */}
        <div className="phonepay-header">
          <Link to="/ridepayment" className="back-btn-phonepay">← Back</Link>
          <div className="logo-phonepay">RIDIFY</div>
          <div className="header-time-phonepay">
            <span>{formattedTime}</span>
            <span>{formattedDate}</span>
          </div>
        </div>

        <div className="phonepay-main">
          <div className="phonepay-grid">
            {/* Left Column - QR Code Section */}
            <div className="qr-section">
              <div className="qr-card">
                <div className="qr-header">
                  <span className="qr-icon">📱</span>
                  <h2>Pay through UPI</h2>
                </div>
                
                <div className="qr-image-container">
                  <img src="/images/qr image.png" alt="QR Code" className="qr-image" />
                  <div className="qr-glow"></div>
                </div>
                
                <div className="qr-text">
                  <strong>Scan and Pay</strong>
                  <p>Scan the QR code using any UPI app on your phone</p>
                </div>

                <div className="upi-apps">
                  <span>GPay</span>
                  <span>PhonePe</span>
                  <span>Paytm</span>
                  <span>Amazon Pay</span>
                  <span>BHIM</span>
                </div>
              </div>
            </div>

            {/* Right Column - Payment Form */}
            <div className="payment-form-section-phonepay">
              <div className="form-card-phonepay">
                <h3 className="form-title">Enter Payment Details</h3>
                
                {/* UPI Input */}
                <div className="input-group-phonepay">
                  <label>UPI ID / Mobile Number</label>
                  <div className="input-wrapper">
                    <span className="input-icon">@</span>
                    <input
                      type="text"
                      placeholder="example@upi or 9876543210"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                    />
                  </div>
                  <button 
                    className={`verify-btn ${isVerified ? 'verified' : ''}`}
                    onClick={handleVerify}
                  >
                    {isVerified ? '✓ Verified' : 'Verify VPA'}
                  </button>
                </div>

                {/* Terms & Conditions */}
                <div className="terms-section">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                    />
                    <span className="checkmark"></span>
                    I agree with the <Link to="/privacy">Privacy Policy</Link> by proceeding with this payment.
                  </label>
                </div>

                {/* Amount */}
                <div className="amount-section">
                  <div className="amount-label">Total Amount Payable</div>
                  <div className="amount-value">₹299.00</div>
                  <div className="amount-breakdown">
                    <span>Base Fare: ₹249</span>
                    <span>+ Distance: ₹50</span>
                    <span>+ Tax: ₹0</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="action-buttons-phonepay">
                  <Link to='/ridetransactionsuccess'>
                    <button 
                      className="make-payment-btn"
                      disabled={!upiId || !agreeTerms}
                    >
                      Make Payment → 
                    </button>
                  </Link>
                  <Link to="/ridepayment">
                    <button className="cancel-btn">Cancel</button>
                  </Link>
                </div>

                {/* Secure Info */}
                <div className="secure-info-phonepay">
                  <span>🔒</span>
                  <div>
                    <strong>Secure UPI Payment</strong>
                    <p>Your transaction is encrypted and secure</p>
                  </div>
                </div>
              </div>

              {/* Weather & Support */}
              <div className="support-bar-phonepay">
                <div className="weather-phonepay">
                  <span>🌤️</span>
                  <span>34°C</span>
                  <span>Partly sunny</span>
                </div>
                <div className="help-phonepay">
                  <span>❓</span>
                  <span>Need help? Call +91-9876543210</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ridephonepay;