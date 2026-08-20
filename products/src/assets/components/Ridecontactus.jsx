
// import { useState } from "react";
// import "../styles/Ridecontactus.css";

// const Ridecontactus = () => {
//   const [active, setActive] = useState(null);

//   return (
//     <div className="contact-page">

//       {/* LEFT IMAGE */}
//       <div className="left-section">
//         <img
//           src="/images/contactimg.png"
//           alt="Contact Illustration"
//           className="contact-illustration"
//         />
//       </div>

//       <div className="right-section">
//         <h2 className="contact-title">Contact Us</h2>

//         <form className="contact-form">
//           <input type="text" placeholder="Name" />
//           <input type="email" placeholder="Email" />
//           <textarea placeholder="Message"></textarea>
//           <button className="send-btn">Send Message</button>
//         </form>
//       </div>

//       <div className="icon-bar">
//         <div
//           className="icon-circle"
//           onClick={() => setActive(active === "phone" ? null : "phone")}
//         >
//           📞
//           {active === "phone" && (
//             <span className="tooltip">+91 98765 43210</span>
//           )}
//         </div>

//         <div
//           className="icon-circle"
//           onClick={() => setActive(active === "email" ? null : "email")}
//         >
//           ✉️
//           {active === "email" && (
//             <span className="tooltip">support@ridebook.com</span>
//           )}
//         </div>

//         <div
//           className="icon-circle"
//           onClick={() => setActive(active === "social" ? null : "social")}
//         >
//           @
//           {active === "social" && (
//             <span className="tooltip">@ridebook_support</span>
//           )}
//         </div>
//       </div>

//     </div>
//   );
// };

// export default Ridecontactus;







import { useState } from "react";
import "../styles/Ridecontactus.css";

const Ridecontactus = () => {
  const [active, setActive] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Message sent successfully!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="contact-wrapper">
      {/* Background */}
      <div className="contact-bg">
        <img src="/images/login-bg.jpg" alt="Background" className="bg-image" />
        <div className="bg-overlay"></div>
      </div>

      {/* Contact Card */}
      <div className="contact-card">
        {/* Left Side - Info Section */}
        <div className="contact-info">
          <div className="info-content">
            <h1 className="info-title">Contact Us</h1>
            <p className="info-subtitle">We'd love to hear from you</p>
            
            <div className="info-details">
              <div className="info-item">
                <div className="info-icon">📍</div>
                <div>
                  <h4>Address</h4>
                  <p>123 Ride Street, Bike City, 560001</p>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon">📞</div>
                <div>
                  <h4>Phone</h4>
                  <p>+91 98765 43210</p>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon">✉️</div>
                <div>
                  <h4>Email</h4>
                  <p>support@ridego.com</p>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon">⏰</div>
                <div>
                  <h4>Working Hours</h4>
                  <p>Mon - Sat: 9AM - 7PM</p>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="social-icons">
              <div className="social-icon">📘</div>
              <div className="social-icon">📷</div>
              <div className="social-icon">🐦</div>
              <div className="social-icon">💼</div>
            </div>
          </div>
        </div>

        {/* Right Side - Contact Form */}
        <div className="contact-form-section">
          <div className="form-content">
            <h2 className="form-title">Get in Touch</h2>
            <p className="form-subtitle">Send us a message and we'll respond soon</p>

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="input-group">
                <label>Your Name</label>
                <input 
                  type="text" 
                  name="name"
                  placeholder="Enter your full name" 
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  placeholder="Enter your email" 
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <label>Message</label>
                <textarea 
                  name="message"
                  placeholder="Write your message here..." 
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="send-btn">
                SEND MESSAGE <span className="btn-arrow">→</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="floating-buttons">
        <div
          className="float-circle"
          onMouseEnter={() => setActive("phone")}
          onMouseLeave={() => setActive(null)}
        >
          📞
          {active === "phone" && (
            <span className="float-tooltip">+91 98765 43210</span>
          )}
        </div>

        <div
          className="float-circle"
          onMouseEnter={() => setActive("email")}
          onMouseLeave={() => setActive(null)}
        >
          ✉️
          {active === "email" && (
            <span className="float-tooltip">support@ridego.com</span>
          )}
        </div>

        <div
          className="float-circle"
          onMouseEnter={() => setActive("social")}
          onMouseLeave={() => setActive(null)}
        >
          @
          {active === "social" && (
            <span className="float-tooltip">@ridego_official</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Ridecontactus;