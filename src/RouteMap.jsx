import React, { useState } from 'react';

const RouteMap = () => {
  // State for origin and destination cities
  const [origin, setOrigin] = useState('Coimbatore');
  const [destination, setDestination] = useState('Chennai');
  const [currentRoute, setCurrentRoute] = useState({
    from: 'Coimbatore',
    to: 'Chennai'
  });

  // Major Indian logistics hubs
  const majorCities = [
    'Coimbatore',
    'Chennai',
    'Bengaluru',
    'Mumbai',
    'Delhi',
    'Hyderabad',
    'Kochi',
    'Kolkata',
    'Ahmedabad',
    'Pune'
  ];

  // Generate dynamic Google Maps Embed URL based on selected cities
  const mapEmbedUrl = `https://maps.google.com/maps?q=from%20${encodeURIComponent(currentRoute.from)}%20to%20${encodeURIComponent(currentRoute.to)}&output=embed`;

  const handleRouteSearch = (e) => {
    e.preventDefault();
    setCurrentRoute({
      from: origin,
      to: destination
    });
  };

  return (
    <div style={styles.container}>
      {/* Header & City Selectors */}
      <div style={styles.header}>
        <div>
          <h3 style={styles.title}>Live Highway Corridor Tracker</h3>
          <p style={styles.subtitle}>
            Active Corridor: <strong>{currentRoute.from}</strong> ➔ <strong>{currentRoute.to}</strong>
          </p>
        </div>

        {/* Dynamic Route Controls */}
        <form onSubmit={handleRouteSearch} style={styles.controlForm}>
          <div style={styles.selectGroup}>
            <label style={styles.label}>Origin Hub:</label>
            <select 
              value={origin} 
              onChange={(e) => setOrigin(e.target.value)}
              style={styles.select}
            >
              {majorCities.map((city) => (
                <option key={`origin-${city}`} value={city}>{city}</option>
              ))}
            </select>
          </div>

          <div style={styles.selectGroup}>
            <label style={styles.label}>Destination Hub:</label>
            <select 
              value={destination} 
              onChange={(e) => setDestination(e.target.value)}
              style={styles.select}
            >
              {majorCities.map((city) => (
                <option key={`dest-${city}`} value={city}>{city}</option>
              ))}
            </select>
          </div>

          <button type="submit" style={styles.button}>
            Update Corridor Route
          </button>
        </form>
      </div>

      {/* Dynamic Google Map Display */}
      <div style={styles.mapFrameWrapper}>
        <iframe
          title="Dynamic LoadMatch Route Map"
          width="100%"
          height="480"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          src={mapEmbedUrl}
        ></iframe>
      </div>
    </div>
  );
};

// Styling
const styles = {
  container: {
    width: '100%',
    margin: '20px 0',
    fontFamily: "'Poppins', sans-serif"
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    flexWrap: 'wrap',
    gap: '15px'
  },
  title: {
    color: '#003366',
    margin: 0,
    fontSize: '20px',
    fontWeight: '700'
  },
  subtitle: {
    color: '#475569',
    margin: '4px 0 0 0',
    fontSize: '14px'
  },
  controlForm: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '12px',
    flexWrap: 'wrap'
  },
  selectGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  label: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#64748b'
  },
  select: {
    padding: '8px 12px',
    borderRadius: '6px',
    border: '1px solid #cbd5e1',
    backgroundColor: '#ffffff',
    fontSize: '14px',
    color: '#1e293b',
    outline: 'none'
  },
  button: {
    padding: '9px 18px',
    borderRadius: '6px',
    border: 'none',
    backgroundColor: '#003366',
    color: '#ffffff',
    fontWeight: '600',
    fontSize: '14px',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease'
  },
  mapFrameWrapper: {
    width: '100%',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
    border: '1px solid #e2e8f0'
  }
};

export default RouteMap;