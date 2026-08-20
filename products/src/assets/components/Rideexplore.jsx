
// import { Link, Route, Routes } from 'react-router-dom';
// import '../styles/Rideexplore.css';
// import Rideabout from './Rideabout';
// import Ridesafety from './Ridesafety';
// import Ridecontactus from './Ridecontactus';
// import Ride from './Ride';
// import Ridelogin from './Ridelogin';
// import Ridesignup from './Ridesignup';

// const Rideexplore = () => {
//   return (
//     <div className="vefg">

//       <section className="header">
//         <div className="header_image">
        
//            <img src="/images/rlogo.png" alt="error" height="100px" width="100px" />
//         </div>
//         <div className="header_menu">
//           <Link to="Rideabout">About</Link>
//           <Link to="RideSafety">Safety</Link>
//           <Link to="RideContact">Contact us</Link>
//           <Link to="login">Login</Link>
//           <Link to="signup">Signup</Link>
//         </div>
//       </section>

//       {/* VIDEO SECTION */}
//       <div className="video-container">
//         <video autoPlay muted loop className="background-video">
//           <source src="/videos/home video.mp4" type="video/mp4" />
//           Your browser does not support the video tag.
//         </video>

//         <div className="overlay-content">
//           <section className="parent">
//             <section className="body">
//               <section className="mid">
//                 <Routes>
//                   <Route path="/about" element={<Rideabout />} />
//                   <Route path="/safety" element={<Ridesafety />} />
//                   <Route path="/contact" element={<Ridecontactus />} />
//                   <Route path="/login" element={<Ridelogin />} />
//                   <Route path="/signup" element={<Ridesignup />} />
//                 </Routes>

//                 <h1>
//                   Two wheels beneath, the sky above—  
//                   Every mile echoes freedom and love.
//                 </h1>
//               </section>

//               <div className="button">
//                 <Link to="Ride">
//                   <button>Explore</button>
//                 </Link>
//                 <Routes>
//                   <Route path="/ride" element={<Ride />} />
//                 </Routes>
//               </div>
//             </section>
//           </section>
//         </div>
//       </div>

//     </div>
//   );
// };

// export default Rideexplore;



import { Link, Route, Routes } from 'react-router-dom';
import '../styles/Rideexplore.css';
import Rideabout from './Rideabout';
import Ridesafety from './Ridesafety';
import Ridecontactus from './Ridecontactus';
import Ride from './Ride';
import Ridelogin from './Ridelogin';
import Ridesignup from './Ridesignup';

const Rideexplore = () => {
  return (
    <div className="main-wrapper">
      
      {/* HEADER */}
      <nav className="navbar">
        <div className="nav-brand">
          <img src="/images/rlogo.png" alt="logo" className="nav-logo" />
          <span className="nav-brand-text">RIDIFY</span>
        </div>
        <div className="nav-links">
          <Link to="Rideabout">About</Link>
          <Link to="RideSafety">Safety</Link>
          <Link to="RideContact">Contact</Link>
          <Link to="login" className="nav-login">Log in</Link>
          <Link to="signup" className="nav-signup">Sign up</Link>
        </div>
      </nav>

      {/* BODY SECTION */}
      <div className="hero-wrapper">
        <video autoPlay muted loop className="hero-video">
          <source src="/videos/home video.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay"></div>
        
        <div className="hero-content">
          {/* Moving Text */}
          <div className="moving-text-container">
            <div className="moving-text">
              <span>✦ EXPERIENCE THE RIDE ...+ ✦</span>
            </div>
          </div>

          {/* WHERE TO? Heading */}
          <h1 className="hero-title">WHERE <span className="highlight">TO?</span></h1>
          
          {/* Quote */}
          <p className="hero-quote">
            "Two wheels beneath, the sky above—<br />
            Every mile echoes freedom and love."
          </p>
          
          {/* Explore Button */}
          <Link to="Ride">
            <button className="hero-btn">
              EXPLORE NOW <span className="btn-arrow">→</span>
            </button>
          </Link>
          
          {/* Scroll Indicator */}
          <div className="scroll-wrapper">
            <div className="scroll-line"></div>
            <span className="scroll-text">SCROLL</span>
          </div>
        </div>

        
        <div className="weather-widget">
          <span className="temp">33°C</span>
          <span className="weather-condition">Mostly sunny</span>
        </div>

        {/* Search Widget */}
        <div className="search-widget">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input type="text" placeholder="Search" />
          </div>
        </div>
      </div>

      <Routes>
        <Route path="/about" element={<Rideabout />} />
        <Route path="/safety" element={<Ridesafety />} />
        <Route path="/contact" element={<Ridecontactus />} />
        <Route path="/login" element={<Ridelogin />} />
        <Route path="/signup" element={<Ridesignup />} />
        <Route path="/ride" element={<Ride />} />
      </Routes>
    </div>
  );
};

export default Rideexplore;