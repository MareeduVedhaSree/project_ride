

// import { Link } from 'react-router-dom';
// import '../styles/RidePrePayment.css';

// const RidePrePayment = () => {
   
//     return (
//         <div className="pay">
//             <section className="header">
//                 <iframe
//                     src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3794.101785740074!2d80.7079268148765!3d16.462487799999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35fb86e76a4c8b%3A0x4c054acbdd5138ef!2sPenamaluru%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1619452184572!5m2!1sen!2sin"
//                     width="100%"
//                     height="250"
//                     style={{ border: 0 }}
//                     allowFullScreen=""
//                     loading="lazy"
//                     referrerPolicy="no-referrer-when-downgrade"
//                 ></iframe>
//             </section>

//             <section className="body">
//                 <section className="bike">
//                     <section className="bike_left">
//                         <h1>Bike (Fastest)</h1> <br />
//                         <p>2 mins away · Drop 11:12 PM</p> <br />
//                     </section>
//                     <section className="bike_right">
//                         <h2>₹229</h2>
//                     </section>
//                 </section>

//                 <section className="auto">
//                     <section className="auto_left">
//                         <h1>Auto</h1>
//                         <p>2 mins away · Drop 11:12 PM</p>
//                     </section>
//                     <section className="auto_right">
//                         <h2>₹597</h2>
//                     </section>
//                 </section>

//                 <section className="cab">
//                     <section className="cab_left">
//                         <h1>Cab Economy</h1> <br />
//                         <p>5 mins away · Drop 11:15 PM</p>
//                     </section>
//                     <section className="cab_right">
//                         <h2>₹676</h2>
//                     </section>
//                 </section>

//                 <section className="cab">
//                     <section className="cab_left">
//                         <h1>Cab Premium</h1>
//                         <p>5 mins away · Drop 11:15 PM</p>
//                     </section>
//                     <section className="cab_right">
//                         <h2>₹696</h2>
//                     </section>
//                 </section>
//             </section>

//             <section className="footer">
                            
     
//               <Link to='/ridepayment'><button>Book Bike</button></Link> 

//             </section>
//         </div>
//     );
// };

// export default RidePrePayment;























// import { Link, useLocation } from 'react-router-dom';
// import { useState, useEffect } from 'react';
// import '../styles/RidePrePayment.css';

// const RidePrePayment = () => {
//   const location = useLocation();
//   const [selectedVehicle, setSelectedVehicle] = useState('bike');
//   const [rideData, setRideData] = useState({
//     from: 'Select pickup',
//     to: 'Select drop',
//     distance: '0 km',
//     duration: '0 mins',
//     fromAddress: '',
//     toAddress: ''
//   });

//   useEffect(() => {
//     // Log to check what data is coming from Ridebook
//     console.log('Received data in RidePrePayment:', location.state);
    
//     // Get data passed from Ridebook
//     if (location.state) {
//       setRideData({
//         from: location.state.fromLocation || location.state.from || 'Select pickup',
//         to: location.state.toLocation || location.state.to || 'Select drop',
//         distance: location.state.distance || '0 km',
//         duration: location.state.duration || '0 mins',
//         fromAddress: location.state.fromAddress || '',
//         toAddress: location.state.toAddress || '',
//         pickupCoords: location.state.pickupCoords,
//         dropCoords: location.state.dropCoords
//       });
//     } else {
//       console.log('No location state received - using default values');
//     }
//   }, [location.state]);

//   // Calculate price based on distance
//   const calculatePrice = (distance, vehicleType) => {
//     // Parse distance (remove 'km' and convert to number)
//     let dist = 0;
//     if (distance && typeof distance === 'string') {
//       dist = parseFloat(distance) || 0;
//     } else if (distance && typeof distance === 'number') {
//       dist = distance;
//     }
    
//     // Base prices per km
//     const rates = {
//       bike: 8,
//       auto: 12,
//       cab: 18
//     };
    
//     const baseFare = {
//       bike: 25,
//       auto: 40,
//       cab: 60
//     };
    
//     const rate = rates[vehicleType] || 8;
//     const base = baseFare[vehicleType] || 25;
    
//     return Math.round(base + (dist * rate));
//   };

//   // Get distance as number
//   const getDistanceNumber = () => {
//     if (!rideData.distance) return 0;
//     const distStr = rideData.distance.toString();
//     const num = parseFloat(distStr);
//     return isNaN(num) ? 0 : num;
//   };

//   const distanceNum = getDistanceNumber();
  
//   // Vehicle options with dynamic pricing
//   const vehicles = [
//     { id: 'bike', name: 'Bike', icon: '🏍️', description: 'Fast & affordable', 
//       price: calculatePrice(rideData.distance, 'bike'), 
//       time: '2 mins away', eta: '2' },
//     { id: 'auto', name: 'Auto', icon: '🚛', description: 'For 2-3 people', 
//       price: calculatePrice(rideData.distance, 'auto'), 
//       time: '2 mins away', eta: '2' },
//     { id: 'cab', name: 'Cab Economy', icon: '🚗', description: 'Comfortable ride', 
//       price: calculatePrice(rideData.distance, 'cab'), 
//       time: '5 mins away', eta: '5' },
//     { id: 'cab-premium', name: 'Cab Premium', icon: '✨', description: 'Luxury experience', 
//       price: Math.round(calculatePrice(rideData.distance, 'cab') * 1.15), 
//       time: '5 mins away', eta: '5' }
//   ];

//   const getArrivalTime = (minutes) => {
//     const now = new Date();
//     now.setMinutes(now.getMinutes() + parseInt(minutes) + 5);
//     return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
//   };

//   const selectedVehicleData = vehicles.find(v => v.id === selectedVehicle);

//   // Get map embed URL based on coordinates
//   const getMapEmbedUrl = () => {
//     if (rideData.pickupCoords && rideData.dropCoords) {
//       const pickupLat = rideData.pickupCoords[0];
//       const pickupLng = rideData.pickupCoords[1];
//       const dropLat = rideData.dropCoords[0];
//       const dropLng = rideData.dropCoords[1];
//       return `https://www.openstreetmap.org/export/embed.html?bbox=${Math.min(pickupLng, dropLng) - 0.1},${Math.min(pickupLat, dropLat) - 0.1},${Math.max(pickupLng, dropLng) + 0.1},${Math.max(pickupLat, dropLat) + 0.1}&layer=mapnik&marker=${pickupLat},${pickupLng}&marker=${dropLat},${dropLng}`;
//     }
//     return "https://www.openstreetmap.org/export/embed.html?bbox=80.60,16.40,80.75,16.55&layer=mapnik&marker=16.50,80.65";
//   };

//   return (
//     <div className="prepayment-container">
//       {/* Map Section */}
//       <div className="prepayment-map">
//         <div className="map-header-icons">
//           <span className="map-title">🗺️ {rideData.from} → {rideData.to}</span>
//           <button className="open-maps-btn" onClick={() => window.open(getMapEmbedUrl(), '_blank')}>
//             Open in Maps
//           </button>
//         </div>
        
//         {/* Embedded Map */}
//         <div className="map-embed">
//           <iframe
//             src={getMapEmbedUrl()}
//             width="100%"
//             height="100%"
//             style={{ border: 0 }}
//             allowFullScreen
//             loading="lazy"
//             title="Route Map"
//           ></iframe>
//         </div>
        
//         {/* Route Summary on Map */}
//         <div className="map-route-summary">
//           <div className="map-route-from">
//             <span className="map-dot pickup"></span>
//             <span>{rideData.from}</span>
//           </div>
//           <div className="map-route-line"></div>
//           <div className="map-route-to">
//             <span className="map-dot drop"></span>
//             <span>{rideData.to}</span>
//           </div>
//         </div>
//       </div>

//       {/* Content Section */}
//       <div className="prepayment-content">
//         {/* Trip Info Card - Shows Actual Distance */}
//         <div className="trip-info-card">
//           <div className="trip-route-detail">
//             <div className="route-point">
//               <div className="point-dot pickup"></div>
//               <div className="point-text">
//                 <span className="point-label">FROM</span>
//                 <span className="point-value">{rideData.from}</span>
//                 {rideData.fromAddress && (
//                   <span className="point-address">{rideData.fromAddress.substring(0, 50)}...</span>
//                 )}
//               </div>
//             </div>
//             <div className="route-line"></div>
//             <div className="route-point">
//               <div className="point-dot drop"></div>
//               <div className="point-text">
//                 <span className="point-label">TO</span>
//                 <span className="point-value">{rideData.to}</span>
//                 {rideData.toAddress && (
//                   <span className="point-address">{rideData.toAddress.substring(0, 50)}...</span>
//                 )}
//               </div>
//             </div>
//           </div>
          
//           {/* Distance and Duration - This shows the actual calculated values */}
//           <div className="trip-meta">
//             <div className="meta-item">
//               <span>📏</span>
//               <div>
//                 <p>Distance</p>
//                 <h3>{rideData.distance}</h3>
//               </div>
//             </div>
//             <div className="meta-item">
//               <span>⏱️</span>
//               <div>
//                 <p>Duration</p>
//                 <h3>{rideData.duration}</h3>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Section Title */}
//         <div className="section-title">
//           <h2>Select Your Ride</h2>
//           <p>Choose the best option for your journey</p>
//         </div>

//         {/* Vehicle Options */}
//         <div className="vehicle-options">
//           {vehicles.map((vehicle) => (
//             <div 
//               key={vehicle.id}
//               className={`vehicle-card ${selectedVehicle === vehicle.id ? 'selected' : ''}`}
//               onClick={() => setSelectedVehicle(vehicle.id)}
//             >
//               <div className="vehicle-icon">{vehicle.icon}</div>
//               <div className="vehicle-details">
//                 <div className="vehicle-header">
//                   <h3>{vehicle.name}</h3>
//                   <span className="vehicle-price">₹{vehicle.price}</span>
//                 </div>
//                 <p className="vehicle-desc">{vehicle.description}</p>
//                 <div className="vehicle-time">
//                   <span>⏱️ {vehicle.time}</span>
//                   <span>Drop {getArrivalTime(vehicle.eta)}</span>
//                 </div>
//               </div>
//               <div className="vehicle-select">
//                 <div className={`radio-btn ${selectedVehicle === vehicle.id ? 'active' : ''}`}></div>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="weather-search">
//           <div className="weather-info">
//             <span>🌤️</span>
//             <div>
//               <h4>31°C</h4>
//               <p>Partly sunny</p>
//             </div>
//           </div>
//           <div className="search-bar">
//             <span>🔍</span>
//             <input type="text" placeholder="Search destinations..." />
//           </div>
//         </div>

//         {/* Book Button */}
//         <Link to='/ridepayment' state={{ 
//           vehicleType: selectedVehicle,
//           fare: selectedVehicleData?.price,
//           from: rideData.from,
//           to: rideData.to,
//           distance: rideData.distance
//         }} className="book-btn-link">
//           <button className="book-ride-btn">
//             Book {selectedVehicleData?.name || 'Ride'} Now →
//           </button>
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default RidePrePayment;




import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import '../styles/RidePrePayment.css';

const RidePrePayment = () => {
  const location = useLocation();
  const [selectedVehicle, setSelectedVehicle] = useState('bike');
  const [rideData, setRideData] = useState({
    from: 'Select pickup',
    to: 'Select drop',
    distance: '0 km',
    duration: '0 mins',
    fromAddress: '',
    toAddress: ''
  });

  useEffect(() => {
    console.log('Received data in RidePrePayment:', location.state);
    
    if (location.state) {
      setRideData({
        from: location.state.fromLocation || location.state.from || 'Select pickup',
        to: location.state.toLocation || location.state.to || 'Select drop',
        distance: location.state.distance || '0 km',
        duration: location.state.duration || '0 mins',
        fromAddress: location.state.fromAddress || '',
        toAddress: location.state.toAddress || '',
        pickupCoords: location.state.pickupCoords,
        dropCoords: location.state.dropCoords
      });
    }
  }, [location.state]);

  const calculatePrice = (distance, vehicleType) => {
    let dist = 0;
    if (distance && typeof distance === 'string') {
      dist = parseFloat(distance) || 0;
    } else if (distance && typeof distance === 'number') {
      dist = distance;
    }
    
    const rates = { bike: 8, auto: 12, cab: 18 };
    const baseFare = { bike: 25, auto: 40, cab: 60 };
    const rate = rates[vehicleType] || 8;
    const base = baseFare[vehicleType] || 25;
    
    return Math.round(base + (dist * rate));
  };

  const getDistanceNumber = () => {
    if (!rideData.distance) return 0;
    const distStr = rideData.distance.toString();
    const num = parseFloat(distStr);
    return isNaN(num) ? 0 : num;
  };

  const distanceNum = getDistanceNumber();
  
  const vehicles = [
    { id: 'bike', name: 'Bike', icon: '🏍️', description: 'Fast & affordable', 
      price: calculatePrice(rideData.distance, 'bike'), time: '2 mins away', eta: '2' },
    { id: 'auto', name: 'Auto', icon: '🚛', description: 'For 2-3 people', 
      price: calculatePrice(rideData.distance, 'auto'), time: '2 mins away', eta: '2' },
    { id: 'cab', name: 'Cab Economy', icon: '🚗', description: 'Comfortable ride', 
      price: calculatePrice(rideData.distance, 'cab'), time: '5 mins away', eta: '5' },
    { id: 'cab-premium', name: 'Cab Premium', icon: '✨', description: 'Luxury experience', 
      price: Math.round(calculatePrice(rideData.distance, 'cab') * 1.15), time: '5 mins away', eta: '5' }
  ];

  const getArrivalTime = (minutes) => {
    const now = new Date();
    now.setMinutes(now.getMinutes() + parseInt(minutes) + 5);
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const selectedVehicleData = vehicles.find(v => v.id === selectedVehicle);

  const getMapEmbedUrl = () => {
    if (rideData.pickupCoords && rideData.dropCoords) {
      const pickupLat = rideData.pickupCoords[0];
      const pickupLng = rideData.pickupCoords[1];
      const dropLat = rideData.dropCoords[0];
      const dropLng = rideData.dropCoords[1];
      return `https://www.openstreetmap.org/export/embed.html?bbox=${Math.min(pickupLng, dropLng) - 0.1},${Math.min(pickupLat, dropLat) - 0.1},${Math.max(pickupLng, dropLng) + 0.1},${Math.max(pickupLat, dropLat) + 0.1}&layer=mapnik&marker=${pickupLat},${pickupLng}&marker=${dropLat},${dropLng}`;
    }
    return "https://www.openstreetmap.org/export/embed.html?bbox=80.60,16.40,80.75,16.55&layer=mapnik&marker=16.50,80.65";
  };

  const currentDate = new Date();
  const formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const formattedDate = currentDate.toLocaleDateString();

  return (
    <div className="prepayment-page">
      {/* Animated Background */}
      <div className="prepayment-bg">
        <div className="gradient-orb-prepayment orb1-prepayment"></div>
        <div className="gradient-orb-prepayment orb2-prepayment"></div>
        <div className="gradient-orb-prepayment orb3-prepayment"></div>
        <div className="bg-overlay-prepayment"></div>
      </div>

      <div className="prepayment-container-new">
        {/* Header */}
        <div className="prepayment-header-new">
          <Link to="/ridebook" className="back-btn-new">← Back</Link>
          <div className="logo-new">RIDIFY</div>
          <div className="header-right-new">
            <span className="time-new">{formattedTime}</span>
            <span className="date-new">{formattedDate}</span>
          </div>
        </div>

        {/* Hero Section */}
        <div className="prepayment-hero">
          <div className="route-badge">
            <span className="from-city">{rideData.from}</span>
            <span className="arrow-icon">→</span>
            <span className="to-city">{rideData.to}</span>
          </div>
          <div className="distance-badge">
            <span>📏 {rideData.distance}</span>
            <span>⏱️ {rideData.duration}</span>
          </div>
        </div>

        <div className="prepayment-main-grid">
          {/* Left Column - Map Section */}
          <div className="map-section-new">
            <div className="map-card-new">
              <div className="map-header-new">
                <h3>📍 Live Route Tracking</h3>
                <span>Real-time location</span>
              </div>
              <div className="map-container-new">
                <iframe
                  src={getMapEmbedUrl()}
                  width="100%"
                  height="100%"
                  style={{ border: 0, borderRadius: '16px' }}
                  allowFullScreen
                  loading="lazy"
                  title="Route Map"
                ></iframe>
              </div>
              <div className="map-route-summary-new">
                <div className="route-point-new">
                  <div className="point-dot-new pickup"></div>
                  <div className="point-text-new">
                    <span className="point-label">FROM</span>
                    <span className="point-value">{rideData.from}</span>
                  </div>
                </div>
                <div className="route-line-new"></div>
                <div className="route-point-new">
                  <div className="point-dot-new drop"></div>
                  <div className="point-text-new">
                    <span className="point-label">TO</span>
                    <span className="point-value">{rideData.to}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Weather Widget */}
            <div className="weather-card-new">
              <div className="weather-icon-new">🌤️</div>
              <div className="weather-info-new">
                <span className="temp-new">34°C</span>
                <span className="condition-new">Mostly sunny</span>
              </div>
              <div className="location-new">📍 Vijayawada, IN</div>
            </div>
          </div>

          {/* Right Column - Vehicle Selection */}
          <div className="vehicles-section-new">
            <div className="section-header-new">
              <h2>Select Your Ride</h2>
              <p>Choose the best option for your journey</p>
            </div>

            <div className="vehicles-list-new">
              {vehicles.map((vehicle) => (
                <div 
                  key={vehicle.id}
                  className={`vehicle-item-new ${selectedVehicle === vehicle.id ? 'selected' : ''}`}
                  onClick={() => setSelectedVehicle(vehicle.id)}
                >
                  <div className="vehicle-icon-new">{vehicle.icon}</div>
                  <div className="vehicle-details-new">
                    <div className="vehicle-name-price">
                      <h3>{vehicle.name}</h3>
                      <span className="vehicle-price-new">₹{vehicle.price}</span>
                    </div>
                    <p className="vehicle-desc-new">{vehicle.description}</p>
                    <div className="vehicle-time-new">
                      <span>⏱️ {vehicle.time}</span>
                      <span>Drop {getArrivalTime(vehicle.eta)}</span>
                    </div>
                  </div>
                  <div className="vehicle-select-new">
                    <div className={`radio-new ${selectedVehicle === vehicle.id ? 'active' : ''}`}></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Price Comparison */}
            <div className="price-comparison">
              <div className="comparison-item bike">
                <span>🏍️</span>
                <span>Bike: ₹{calculatePrice(rideData.distance, 'bike')}</span>
              </div>
              <div className="comparison-item auto">
                <span>🚛</span>
                <span>Auto: ₹{calculatePrice(rideData.distance, 'auto')}</span>
              </div>
              <div className="comparison-item cab">
                <span>🚗</span>
                <span>Cab: ₹{calculatePrice(rideData.distance, 'cab')}</span>
              </div>
            </div>

            {/* Book Button */}
            <Link to='/ridepayment' state={{ 
              vehicleType: selectedVehicle,
              fare: selectedVehicleData?.price,
              from: rideData.from,
              to: rideData.to,
              distance: rideData.distance
            }} className="book-link-new">
              <button className="book-btn-new">
                Continue to Payment → 
              </button>
            </Link>

            {/* Trust Badge */}
            <div className="trust-badge-new">
              <div className="trust-item">
                <span>✓</span>
                <div>
                  <strong>Safe & Reliable</strong>
                  <p>Your safety is our priority</p>
                </div>
              </div>
              <div className="trust-item">
                <span>✓</span>
                <div>
                  <strong>Best Price Guarantee</strong>
                  <p>No hidden charges</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="prepayment-footer">
          <div className="footer-left">
            <span>🔒 Secure Payment</span>
            <span>✓ 100% Protected</span>
          </div>
          <div className="footer-right">
            <span>Need help? Call +91-9876543210</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RidePrePayment;