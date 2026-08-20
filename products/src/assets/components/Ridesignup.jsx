
// import { useNavigate } from 'react-router-dom';
// import '../styles/Ridesignup.css';

// const Ridesignup = () => {
//   const navigate = useNavigate();

//   return (
//     <div className="container">

//       {/* <section className="head_image">
//         <img src="/images/loginimg.jpg" alt="Logo" height="80" width="80" />
//       </section> */}

//       <div className="welcome-section">
//         <h2>Welcome Back!</h2>
//         <p>To keep connected with us, login with your personal info</p>
//         <button className="sign-in-button" onClick={() => navigate('/login')}>
//           SIGN IN
//         </button>
//       </div>

//       <div className="signup-section">
//         <h2>Create Account</h2>

//         <input type="text" placeholder="Full Name" className="input-field" />
//         <input type="email" placeholder="Email Address" className="input-field" />
//         <input type="password" placeholder="Password" className="input-field" />

//         <button className="sign-up-button">
//           SIGN UP
//         </button>
//       </div>

//     </div>
//   );
// };

// export default Ridesignup;





import { useNavigate } from 'react-router-dom';
import '../styles/Ridesignup.css';

const Ridesignup = () => {
  const navigate = useNavigate();

  return (
    <div className="signup-wrapper">
      {/* Background Image */}
      <div className="signup-bg">
        <img src="/images/loginimage.png" alt="Background" className="bg-image" />
        <div className="bg-overlay"></div>
      </div>

      {/* Signup Card */}
      <div className="signup-card">
        {/* Left Side - Sign Up Form */}
        <div className="signup-form-section">
          <div className="signup-content">
            <h2 className="signup-title">Create Account</h2>
            <p className="signup-subtitle">Join us and start your journey today!</p>

            <div className="input-group">
              <label>Full Name</label>
              <input type="text" placeholder="Enter your full name" className="input-field" />
            </div>

            <div className="input-group">
              <label>Email</label>
              <input type="email" placeholder="Enter your email" className="input-field" />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input type="password" placeholder="Create a password" className="input-field" />
            </div>

            <div className="input-group">
              <label>Confirm Password</label>
              <input type="password" placeholder="Confirm your password" className="input-field" />
            </div>

            <button className="signup-button">SIGN UP</button>

            <div className="login-prompt">
              <p>Already have an account?</p>
              <button className="login-redirect" onClick={() => navigate('/login')}>
                SIGN IN
              </button>
            </div>
          </div>
        </div>

        {/* Right Side - Brand Section */}
        <div className="brand-section-right">
          <div className="brand-content-right">
            <div className="brand-header">
              <h1 className="brand-name-right">RideGo</h1>
              <p className="brand-tagline-right">Your ride, your way</p>
            </div>
            
            {/* Image below RideGo */}
            <div className="brand-image-container">
              <img 
                src="/images/ridego-image.jpg" 
                alt="RideGo" 
                className="brand-image"
              />
            </div>
            
            {/* Trust Badge */}
            <div className="trust-badge-right">
              <div className="trust-icon-right">✓</div>
              <div className="trust-text-right">
                <strong>Safe, reliable and trusted</strong>
                <span>Your safety is our priority</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ridesignup;