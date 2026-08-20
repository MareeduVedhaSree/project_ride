// import '../styles/Ridelogin.css';
// import { useNavigate } from 'react-router-dom';

// const Ridelogin = () => {
//   const navigate = useNavigate();

//   return (
//     <div className="login-container">

//       {/* <section className="head_image">
//         <img src="/images/loginimg.jpg" alt="Logo" height="80" width="80" />
//       </section> */}

   
//       <div className="login-section">
//         <h2 className="title">Sign In</h2>

//         <input type="email" placeholder="Email" className="input-field" />
//         <input type="password" placeholder="Password" className="input-field" />

//         <a href="#" className="forgot-password">Forgot your password?</a>

//         <button className="login-button">SIGN IN</button>
//       </div>

//       <div className="signup-section">
//         <h2 className="title">Hello, Friend!</h2>
//         <p>Enter your personal details and start your journey with us</p>

//         <button className="sign-up-button" onClick={() => navigate('/signup')}>
//           SIGN UP
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Ridelogin;





import '../styles/Ridelogin.css';
import { useNavigate } from 'react-router-dom';

const Ridelogin = () => {
  const navigate = useNavigate();

  return (
    <div className="login-wrapper">
      {/* Background Image */}
      <div className="login-bg">
        <img src="/images/loginimage.png" alt="Background" className="bg-image" />
        <div className="bg-overlay"></div>
      </div>

      {/* Login Card */}
      <div className="login-card">
        {/* Left Side - Brand Section */}
        <div className="brand-section">
          <div className="brand-content">
            <div className="brand-header">
              <h1 className="brand-name">RideGo</h1>
              <p className="brand-tagline">Your ride, your way</p>
            </div>
            
            {/* Image below RideGo */}
            <div className="brand-image-container">
              <img 
                src="/images/ridego-image.jpg" 
                alt="RideGo" 
                className="brand-image"
              />
            </div>
            
            <div className="trust-badge">
              <div className="trust-icon">✓</div>
              <div className="trust-text">
                <strong>Safe, reliable and trusted</strong>
                <span>Your safety is our priority</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Sign In Section */}
        <div className="signin-section">
          <div className="signin-content">
            <h2 className="signin-title">Sign In</h2>
            <p className="signin-subtitle">Welcome back! Please sign in to continue</p>

            <div className="input-group">
              <label>Email</label>
              <input type="email" placeholder="Enter your email" className="input-field" />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input type="password" placeholder="Enter your password" className="input-field" />
            </div>

            <a href="#" className="forgot-link">Forgot your password?</a>

            <button className="signin-button">SIGN IN</button>

            <div className="signup-prompt">
              <p>Hello, Friend!</p>
              <span>Create an account and start your journey with us today.</span>
              <button className="signup-redirect" onClick={() => navigate('/signup')}>
                SIGN UP
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ridelogin;