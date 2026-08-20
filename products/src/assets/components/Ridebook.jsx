
// import { Link } from 'react-router-dom';
// import '../styles/Ridebook.css';
// import { useState } from 'react';

// const Ridebook = () => {
//   const [when, setWhen] = useState('Now');
//   const [to, setTo] = useState('');
//   const [from, setFrom] = useState('');

//   return (
//     <>
//       <div className="book">
//         <section className="left_part">
//           <section className="header">
//             <h1>RAIDIFY</h1>
            
//           </section>

//           <section className="types">
//             <a href="DAILY RIDES">DAILY RIDES</a>
//             <a href="OUTSTATION">OUTSTATION</a>
//             <a href="RENTALS">RENTALS</a>
//           </section>

//           <section className="locs">
//             <label>FROM</label>
//             <input
//               type="text"
//               placeholder="Enter pickup location"
//               value={from}
//               onChange={(e) => setFrom(e.target.value)}
//             /><br /><br />

//             <label>TO</label>
//             <input
//               type="text"
//               placeholder="Search for a locality or landmark"
//               value={to}
//               onChange={(e) => setTo(e.target.value)}
//             /><br /><br />

//             <label>WHEN</label>
//             <select value={when} onChange={(e) => setWhen(e.target.value)}>
//               <option value="Now">Now</option>
//               <option value="Schedule">Schedule</option>
//             </select><br /><br />

//             {when === 'Schedule' && (
//               <>
//                 <input type="time" /><br /><br />
//                 <input type="date" /><br />
//               </>
//             )}
//           </section>
        
//             <div className='button'>
//   <Link to='/rideprepayement'><button>Next</button></Link> 
// </div>
          
//         </section>

//         <section className="right_part">
//           {/* <img src="/images/Indian Auto.jpg" alt="No image" /> */}
//           {/* <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15305.030488995904!2d80.7079267508591!3d16.462487848404724!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35fb86e76a4c8b%3A0x4c054acbdd5138ef!2sPenamaluru%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1744188415147!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe> */}
//             <iframe
//             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3794.101785740074!2d80.7079268148765!3d16.462487799999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35fb86e76a4c8b%3A0x4c054acbdd5138ef!2sPenamaluru%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1619452184572!5m2!1sen!2sin"
//             width="770"
//             height="740"
//             style={{ border: 0 }}
//             allowFullScreen=""
//             loading="lazy"
//             referrerPolicy="no-referrer-when-downgrade"
//             ></iframe>
//         </section>
//       </div>
//     </>
//   );
// };

// export default Ridebook;







import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import '../styles/Ridebook.css';

// Fix for default markers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Real location database with actual coordinates
const locationDatabase = [
  { name: "Vijayawada", lat: 16.5062, lng: 80.6480, address: "Vijayawada Railway Station, Andhra Pradesh" },
  { name: "Guntur", lat: 16.3067, lng: 80.4365, address: "Guntur City Center, Andhra Pradesh" },
  { name: "Airport", lat: 16.4765, lng: 80.7195, address: "International Airport, Vijayawada" },
  { name: "Railway Station", lat: 16.4532, lng: 80.7012, address: "Vijayawada Railway Station" },
  { name: "City Center", lat: 16.4689, lng: 80.7156, address: "MG Road, Vijayawada" },
  { name: "Bus Stand", lat: 16.4456, lng: 80.6989, address: "PNBS Bus Stand, Vijayawada" },
  { name: "Benz Circle", lat: 16.4825, lng: 80.6999, address: "Benz Circle, Vijayawada" },
  { name: "Patamata", lat: 16.5005, lng: 80.6649, address: "Patamata, Vijayawada" },
  { name: "Labbipet", lat: 16.5119, lng: 80.6518, address: "Labbipet, Vijayawada" },
  { name: "Mogalrajapuram", lat: 16.5054, lng: 80.7366, address: "Mogalrajapuram, Vijayawada" },
  { name: "One Town", lat: 16.5193, lng: 80.6577, address: "One Town, Vijayawada" },
  { name: "Krishna Lanka", lat: 16.4841, lng: 80.6673, address: "Krishna Lanka, Vijayawada" },
  { name: "Penamaluru", lat: 16.4625, lng: 80.7079, address: "Penamaluru, Vijayawada" },
  { name: "Tadigadapa", lat: 16.4482, lng: 80.6845, address: "Tadigadapa, Vijayawada" },
  { name: "Velpuru", lat: 16.4789, lng: 80.7156, address: "Velpuru, Vijayawada" },
  { name: "Kanuru", lat: 16.4589, lng: 80.6987, address: "Kanuru, Vijayawada" },
  { name: "Ganguru", lat: 16.4389, lng: 80.6887, address: "Ganguru, Vijayawada" },
];

const Ridebook = () => {
  const [when, setWhen] = useState('Now');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [fromSuggestions, setFromSuggestions] = useState([]);
  const [toSuggestions, setToSuggestions] = useState([]);
  const [showFromSuggestions, setShowFromSuggestions] = useState(false);
  const [showToSuggestions, setShowToSuggestions] = useState(false);
  const [rideType, setRideType] = useState('daily');
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState('bike');
  const [position, setPosition] = useState([16.5062, 80.6480]); // Vijayawada default
  const [destination, setDestination] = useState(null);
  const [distance, setDistance] = useState('');
  const [duration, setDuration] = useState('');
  const [estimatedFare, setEstimatedFare] = useState('');
  const [fromAddress, setFromAddress] = useState('');
  const [toAddress, setToAddress] = useState('');
  const [weather, setWeather] = useState({ temp: '30°C', condition: 'Partly cloudy' });
  const [nearbyDrivers, setNearbyDrivers] = useState(8);
  const [routePoints, setRoutePoints] = useState([]);

  // Calculate route points between two locations
  const calculateRoutePoints = (startLat, startLng, endLat, endLng) => {
    const points = [];
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const lat = startLat + (endLat - startLat) * t;
      const lng = startLng + (endLng - startLng) * t;
      points.push([lat, lng]);
    }
    return points;
  };

  // Search suggestions
  const searchLocations = (query, type) => {
    if (!query.trim()) {
      type === 'from' ? setFromSuggestions([]) : setToSuggestions([]);
      return;
    }
    
    const filtered = locationDatabase.filter(loc => 
      loc.name.toLowerCase().includes(query.toLowerCase()) ||
      loc.address.toLowerCase().includes(query.toLowerCase())
    );
    
    if (type === 'from') {
      setFromSuggestions(filtered);
    } else {
      setToSuggestions(filtered);
    }
  };

  // Handle location selection
  const selectLocation = (location, type) => {
    if (type === 'from') {
      setFrom(location.name);
      setFromAddress(location.address);
      setPosition([location.lat, location.lng]);
      setShowFromSuggestions(false);
      setFromSuggestions([]);
    } else {
      setTo(location.name);
      setToAddress(location.address);
      setDestination([location.lat, location.lng]);
      setShowToSuggestions(false);
      setToSuggestions([]);
    }
  };

  // Calculate route when both locations are set
  useEffect(() => {
    if (from && to) {
      const fromLoc = locationDatabase.find(loc => loc.name === from);
      const toLoc = locationDatabase.find(loc => loc.name === to);
      
      if (fromLoc && toLoc) {
        const dist = calculateDistance(fromLoc.lat, fromLoc.lng, toLoc.lat, toLoc.lng);
        setDistance(`${dist} km`);
        setDuration(`${Math.round(dist * 2.5)} mins`);
        setEstimatedFare(calculateFare(parseFloat(dist), selectedVehicle));
        const points = calculateRoutePoints(fromLoc.lat, fromLoc.lng, toLoc.lat, toLoc.lng);
        setRoutePoints(points);
        setNearbyDrivers(Math.floor(8 + dist * 2));
      }
    } else {
      setRoutePoints([]);
    }
  }, [from, to, selectedVehicle]);

  // Calculate distance between coordinates
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return (R * c).toFixed(1);
  };

  // Calculate fare
  const calculateFare = (dist, vehicle) => {
    let baseFare, perKm;
    switch(vehicle) {
      case 'bike':
        baseFare = 25;
        perKm = 8;
        break;
      case 'auto':
        baseFare = 40;
        perKm = 12;
        break;
      case 'cab':
        baseFare = 60;
        perKm = 18;
        break;
      default:
        baseFare = 25;
        perKm = 8;
    }
    const fare = baseFare + (dist * perKm);
    return `₹${Math.round(fare)}`;
  };

  // Update fare when vehicle changes
  useEffect(() => {
    if (distance) {
      const distNum = parseFloat(distance);
      setEstimatedFare(calculateFare(distNum, selectedVehicle));
    }
  }, [selectedVehicle]);

  // Swap locations
  const swapLocations = () => {
    const tempFrom = from;
    const tempTo = to;
    const tempFromAddr = fromAddress;
    const tempToAddr = toAddress;
    const tempPos = position;
    const tempDest = destination;
    
    setFrom(tempTo);
    setTo(tempFrom);
    setFromAddress(tempToAddr);
    setToAddress(tempFromAddr);
    
    if (tempDest) setPosition(tempDest);
    if (tempPos) setDestination(tempPos);
    
    if (tempTo && tempFrom) {
      const fromLoc = locationDatabase.find(loc => loc.name === tempTo);
      const toLoc = locationDatabase.find(loc => loc.name === tempFrom);
      if (fromLoc && toLoc) {
        const dist = calculateDistance(fromLoc.lat, fromLoc.lng, toLoc.lat, toLoc.lng);
        setDistance(`${dist} km`);
        setDuration(`${Math.round(dist * 2.5)} mins`);
        setEstimatedFare(calculateFare(parseFloat(dist), selectedVehicle));
        const points = calculateRoutePoints(fromLoc.lat, fromLoc.lng, toLoc.lat, toLoc.lng);
        setRoutePoints(points);
      }
    }
  };

  // Get map center
  const getMapCenter = () => {
    if (destination && position) {
      return [(position[0] + destination[0]) / 2, (position[1] + destination[1]) / 2];
    }
    return position;
  };

  return (
    <div className="ridebook-container">
      <div className="ridebook-wrapper">
        {/* Header */}
        <div className="ridebook-header">
          <Link to="/ride" className="back-link">← Back to Home</Link>
          <div className="logo">RIDIFY</div>
          <div className="help-icon">❓</div>
        </div>

        {/* Main Content */}
        <div className="ridebook-content">
          {/* Left Section - Booking Form */}
          <div className="booking-form">
            <div className="form-header">
              <h1>Book Your Ride</h1>
              <p>Fast, safe & comfortable travel at your fingertips</p>
            </div>

            {/* Ride Types */}
            <div className="ride-types">
              <button 
                className={`type-btn ${rideType === 'daily' ? 'active' : ''}`}
                onClick={() => setRideType('daily')}
              >
                <span>🚗</span>
                DAILY RIDES
              </button>
              <button 
                className={`type-btn ${rideType === 'outstation' ? 'active' : ''}`}
                onClick={() => setRideType('outstation')}
              >
                <span>🛣️</span>
                OUTSTATION
              </button>
              <button 
                className={`type-btn ${rideType === 'rentals' ? 'active' : ''}`}
                onClick={() => setRideType('rentals')}
              >
                <span>⌛</span>
                RENTALS
              </button>
            </div>

            {/* Location Inputs */}
            <div className="location-inputs">
              <div className="input-group pickup">
                <label>📍 PICKUP LOCATION</label>
                <input
                  type="text"
                  placeholder="Enter pickup location"
                  className="location-input"
                  value={from}
                  onChange={(e) => {
                    setFrom(e.target.value);
                    searchLocations(e.target.value, 'from');
                    setShowFromSuggestions(true);
                  }}
                  onFocus={() => setShowFromSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowFromSuggestions(false), 200)}
                />
                {showFromSuggestions && fromSuggestions.length > 0 && (
                  <div className="suggestions-dropdown">
                    {fromSuggestions.map((loc, index) => (
                      <div key={index} className="suggestion-item" onClick={() => selectLocation(loc, 'from')}>
                        <span className="suggestion-icon">📍</span>
                        <div>
                          <div className="suggestion-name">{loc.name}</div>
                          <div className="suggestion-address">{loc.address}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="swap-icon" onClick={swapLocations}>
                <span>🔄</span>
              </div>

              <div className="input-group dropoff">
                <label>🎯 DROP LOCATION</label>
                <input
                  type="text"
                  placeholder="Enter drop location"
                  className="location-input"
                  value={to}
                  onChange={(e) => {
                    setTo(e.target.value);
                    searchLocations(e.target.value, 'to');
                    setShowToSuggestions(true);
                  }}
                  onFocus={() => setShowToSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowToSuggestions(false), 200)}
                />
                {showToSuggestions && toSuggestions.length > 0 && (
                  <div className="suggestions-dropdown">
                    {toSuggestions.map((loc, index) => (
                      <div key={index} className="suggestion-item" onClick={() => selectLocation(loc, 'to')}>
                        <span className="suggestion-icon">📍</span>
                        <div>
                          <div className="suggestion-name">{loc.name}</div>
                          <div className="suggestion-address">{loc.address}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* When Option */}
            <div className="schedule-section">
              <div className="when-option">
                <label>⏰ WHEN?</label>
                <div className="when-buttons">
                  <button 
                    className={`when-btn ${when === 'Now' ? 'active' : ''}`}
                    onClick={() => setWhen('Now')}
                  >
                    Now
                  </button>
                  <button 
                    className={`when-btn ${when === 'Schedule' ? 'active' : ''}`}
                    onClick={() => setWhen('Schedule')}
                  >
                    Schedule for later
                  </button>
                </div>
              </div>

              {when === 'Schedule' && (
                <div className="date-time-picker">
                  <input 
                    type="date" 
                    className="date-input"
                    value={scheduleDate}
                    onChange={(e) => setScheduleDate(e.target.value)}
                  />
                  <input 
                    type="time" 
                    className="time-input"
                    value={scheduleTime}
                    onChange={(e) => setScheduleTime(e.target.value)}
                  />
                </div>
              )}
            </div>

           
            <Link 
              to={from && to ? '/rideprepayement' : '#'} 
              state={{ 
                fromLocation: from,
                toLocation: to,
                fromAddress: fromAddress,
                toAddress: toAddress,
                distance: distance,
                duration: duration,
                pickupCoords: position,
                dropCoords: destination
              }} 
              className="next-btn-link"
              onClick={(e) => {
                if (!from || !to) {
                  e.preventDefault();
                  alert('Please enter both pickup and drop locations');
                }
              }}
            >
              <button className="next-btn" disabled={!from || !to}>
                {!from || !to ? 'Select Locations' : 'Next →'}
              </button>
            </Link>
          </div>

          {/* Right Section - Map & Info */}
          <div className="map-section">
            <div className="map-card">
              <div className="map-header">
                <h3>Live Route Tracking</h3>
                <span>📍 Real-time location</span>
              </div>
              
              <MapContainer 
                key={`${position[0]}-${position[1]}-${destination?.[0]}-${destination?.[1]}`}
                center={getMapCenter()} 
                zoom={destination ? 11 : 13} 
                style={{ height: "350px", width: "100%", borderRadius: "15px" }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                />
                <Marker position={position}>
                  <Popup>📍 Pickup: {from || "Vijayawada"}<br/>{fromAddress}</Popup>
                </Marker>
                {destination && (
                  <Marker position={destination}>
                    <Popup>🎯 Drop: {to || "Guntur"}<br/>{toAddress}</Popup>
                  </Marker>
                )}
                {routePoints.length > 0 && (
                  <Polyline 
                    positions={routePoints} 
                    color="#ff6b6b"
                    weight={4}
                    opacity={0.8}
                  />
                )}
              </MapContainer>

              <div className="route-details">
                <div className="route-stats">
                  <div className="stat-item">
                    <span>⏱️</span>
                    <div>
                      <p>Estimated Time</p>
                      <h4>{duration || 'Select locations'}</h4>
                    </div>
                  </div>
                  <div className="stat-item">
                    <span>📏</span>
                    <div>
                      <p>Distance</p>
                      <h4>{distance || 'Select locations'}</h4>
                    </div>
                  </div>
                  <div className="stat-item">
                    <span>💰</span>
                    <div>
                      <p>Estimated Fare</p>
                      <h4>{estimatedFare || 'Select vehicle'}</h4>
                    </div>
                  </div>
                </div>
              </div>

              <div className="weather-widget">
                <span>🌤️</span>
                <div>
                  <h4>{weather.temp}</h4>
                  <p>{weather.condition}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ridebook;