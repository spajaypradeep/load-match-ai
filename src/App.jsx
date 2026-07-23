import React, { useState } from 'react';

// Mock Data: Simulated Back-haul Return Trucks & Available MSME Cargo
const MOCK_TRUCKS = [
  { id: 'TRK-101', driver: 'Ramu S.', route: 'Coimbatore ➔ Chennai', capacity: '5 Tons', location: 'Coimbatore', status: 'Available' },
  { id: 'TRK-102', driver: 'Karthik M.', route: 'Bengaluru ➔ Mumbai', capacity: '10 Tons', location: 'Bengaluru', status: 'Available' },
  { id: 'TRK-103', driver: 'Suresh Kumar', route: 'Delhi ➔ Ahmedabad', capacity: '7 Tons', location: 'Delhi', status: 'In Transit' },
];

const MOCK_CARGO = [
  { id: 'CRG-801', title: 'Textile Machinery Spare Parts', weight: '2.5 Tons', pickup: 'Coimbatore (1.2km off highway)', status: 'Pending Match' },
  { id: 'CRG-802', title: 'Agricultural Pumps & Motors', weight: '4.0 Tons', pickup: 'Salem Corridor', status: 'Pending Match' },
  { id: 'CRG-803', title: 'Auto Components Batch', weight: '6.0 Tons', pickup: 'Hosur Hub', status: 'Matched' },
];

const App = () => {
  // Navigation & Map States
  const [origin, setOrigin] = useState('Coimbatore');
  const [destination, setDestination] = useState('Chennai');
  const [activeRoute, setActiveRoute] = useState({ from: 'Coimbatore', to: 'Chennai' });
  const [matchStatus, setMatchStatus] = useState(null);

  // Dynamic Google Maps Embed URL (No API key needed)
  const mapEmbedUrl = `https://maps.google.com/maps?q=from%20${encodeURIComponent(activeRoute.from)}%20to%20${encodeURIComponent(activeRoute.to)}&output=embed`;

  // Simulated AI Route & Match Handler
  const handleMatchSearch = (e) => {
    e.preventDefault();
    setActiveRoute({ from: origin, to: destination });
    setMatchStatus(`Searching back-haul matches between ${origin} and ${destination}...`);
    
    // Simulate API delay
    setTimeout(() => {
      setMatchStatus(`✓ Matched 2 empty return trucks with local MSME cargo along the ${origin} ➔ ${destination} corridor! (Saved ~115kg CO2)`);
    }, 1000);
  };

  return (
    <div style={styles.appContainer}>
      {/* Top Header */}
      <header style={styles.header}>
        <div>
          <h1 style={styles.headerTitle}>LoadMatch AI</h1>
          <p style={styles.headerSubtitle}>Smart Back-haul Logistics & Corridor Matching Engine</p>
        </div>
        <div style={styles.badge}>Live Demo Mode</div>
      </header>

      {/* Main Content Grid */}
      <div style={styles.gridContainer}>
        
        {/* Left Panel: Route Controller & Live Map */}
        <div style={styles.mainPanel}>
          
          {/* Corridor Search Form */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Set Highway Corridor</h3>
            <form onSubmit={handleMatchSearch} style={styles.form}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Origin Hub:</label>
                <input 
                  type="text" 
                  value={origin} 
                  onChange={(e) => setOrigin(e.target.value)} 
                  style={styles.input} 
                  required
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Destination Hub:</label>
                <input 
                  type="text" 
                  value={destination} 
                  onChange={(e) => setDestination(e.target.value)} 
                  style={styles.input} 
                  required
                />
              </div>

              <button type="submit" style={styles.primaryBtn}>
                Find Match & Update Map
              </button>
            </form>

            {/* AI Status Message */}
            {matchStatus && (
              <div style={styles.statusBox}>
                {matchStatus}
              </div>
            )}
          </div>

          {/* Dynamic Map Component */}
          <div style={styles.card}>
            <div style={styles.mapHeader}>
              <h3 style={styles.cardTitle}>Live Route Map</h3>
              <span style={styles.mapMeta}>Active Corridor: {activeRoute.from} ➔ {activeRoute.to}</span>
            </div>
            <div style={styles.mapWrapper}>
              <iframe
                title="LoadMatch AI Corridor Map"
                width="100%"
                height="400"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                src={mapEmbedUrl}
              ></iframe>
            </div>
          </div>
        </div>

        {/* Right Panel: Simulated Live Data Tables */}
        <div style={styles.sidePanel}>
          
          {/* Active Return Trucks */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Available Return Trucks</h3>
            <div style={styles.tableWrapper}>
              {MOCK_TRUCKS.map((truck) => (
                <div key={truck.id} style={styles.dataRow}>
                  <div>
                    <strong>{truck.driver}</strong> ({truck.id})
                    <div style={styles.subText}>{truck.route} • Cap: {truck.capacity}</div>
                  </div>
                  <span style={styles.tagGreen}>{truck.status}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pending MSME Cargo */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Pending MSME Freight</h3>
            <div style={styles.tableWrapper}>
              {MOCK_CARGO.map((cargo) => (
                <div key={cargo.id} style={styles.dataRow}>
                  <div>
                    <strong>{cargo.title}</strong>
                    <div style={styles.subText}>{cargo.pickup} • {cargo.weight}</div>
                  </div>
                  <span style={cargo.status === 'Matched' ? styles.tagBlue : styles.tagOrange}>
                    {cargo.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

// Inline CSS Styles
const styles = {
  appContainer: {
    fontFamily: "'Poppins', sans-serif",
    backgroundColor: '#f8fafc',
    minHeight: '100vh',
    padding: '20px 40px',
    color: '#1e293b'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '25px',
    borderBottom: '2px solid #e2e8f0',
    paddingBottom: '15px'
  },
  headerTitle: {
    margin: 0,
    color: '#003366',
    fontSize: '28px',
    fontWeight: '800'
  },
  headerSubtitle: {
    margin: '4px 0 0 0',
    color: '#64748b',
    fontSize: '14px'
  },
  badge: {
    backgroundColor: '#10b981',
    color: '#ffffff',
    padding: '6px 14px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '700'
  },
  gridContainer: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '25px'
  },
  mainPanel: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  sidePanel: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '20px',
    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)',
    border: '1px solid #e2e8f0'
  },
  cardTitle: {
    margin: '0 0 15px 0',
    fontSize: '18px',
    color: '#003366',
    fontWeight: '700'
  },
  form: {
    display: 'flex',
    gap: '15px',
    alignItems: 'flex-end'
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
    flex: 1
  },
  label: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#64748b'
  },
  input: {
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid #cbd5e1',
    fontSize: '14px',
    outline: 'none'
  },
  primaryBtn: {
    backgroundColor: '#003366',
    color: '#ffffff',
    border: 'none',
    padding: '11px 20px',
    borderRadius: '6px',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '14px'
  },
  statusBox: {
    marginTop: '15px',
    padding: '12px',
    backgroundColor: '#ecfdf5',
    border: '1px solid #10b981',
    borderRadius: '6px',
    color: '#065f46',
    fontSize: '13px',
    fontWeight: '600'
  },
  mapHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  mapMeta: {
    fontSize: '13px',
    color: '#64748b',
    fontWeight: '600'
  },
  mapWrapper: {
    borderRadius: '8px',
    overflow: 'hidden',
    border: '1px solid #cbd5e1',
    marginTop: '10px'
  },
  tableWrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  dataRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px',
    backgroundColor: '#f8fafc',
    borderRadius: '6px',
    border: '1px solid #f1f5f9'
  },
  subText: {
    fontSize: '12px',
    color: '#64748b',
    marginTop: '2px'
  },
  tagGreen: {
    backgroundColor: '#dcfce7',
    color: '#15803d',
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '11px',
    fontWeight: '700'
  },
  tagOrange: {
    backgroundColor: '#ffedd5',
    color: '#c2410c',
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '11px',
    fontWeight: '700'
  },
  tagBlue: {
    backgroundColor: '#dbeafe',
    color: '#1d4ed8',
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '11px',
    fontWeight: '700'
  }
};

export default App;
