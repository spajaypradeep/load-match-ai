import React from 'react';

export default function MatchList({ matches, onBookMatch }) {
  const totalCo2Saved = matches.reduce((acc, m) => acc + (m.co2SavedKg || 0), 0);
  const totalRevenue = matches.reduce((acc, m) => acc + (m.payout || 0), 0);

  return (
    <div>
      {/* GLOWING KPI METRIC CARDS */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="kpi-card-glow kpi-revenue p-3">
            <small className="text-uppercase fw-bold text-muted" style={{ fontSize: '11px', letterSpacing: '1px' }}>Potential Revenue</small>
            <h3 className="fw-extrabold mb-0 mt-1 text-white">₹{totalRevenue.toLocaleString()}</h3>
            <span className="position-absolute end-0 bottom-0 p-3 opacity-25 fs-1">💰</span>
          </div>
        </div>

        <div className="col-md-4">
          <div className="kpi-card-glow kpi-carbon p-3">
            <small className="text-uppercase fw-bold text-muted" style={{ fontSize: '11px', letterSpacing: '1px' }}>CO₂ Emissions Offset</small>
            <h3 className="fw-extrabold mb-0 mt-1 text-white">{totalCo2Saved.toFixed(1)} <span className="fs-6 text-muted">kg</span></h3>
            <span className="position-absolute end-0 bottom-0 p-3 opacity-25 fs-1">🌱</span>
          </div>
        </div>

        <div className="col-md-4">
          <div className="kpi-card-glow kpi-trips p-3">
            <small className="text-uppercase fw-bold text-muted" style={{ fontSize: '11px', letterSpacing: '1px' }}>Optimized Returns</small>
            <h3 className="fw-extrabold mb-0 mt-1 text-white">{matches.length}</h3>
            <span className="position-absolute end-0 bottom-0 p-3 opacity-25 fs-1">🚚</span>
          </div>
        </div>
      </div>

      {/* MATCH CARDS HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="fw-bold mb-0 text-white">AI Optimal Route Matches</h5>
        <span className="badge badge-soft-success px-3 py-2 rounded-pill">⚡ Dynamic Engine Active</span>
      </div>

      {/* MATCH CARDS */}
      {matches.length === 0 ? (
        <div className="glass-card text-center py-5 p-4">
          <p className="text-muted mb-0">Submit a driver route on the left to compute live AI load matches.</p>
        </div>
      ) : (
        matches.map((match) => (
          <div key={match.id} className="glass-card p-3 mb-3">
            <div className="row align-items-center">
              <div className="col-md-5">
                <span className="badge badge-soft-primary mb-2 px-2 py-1 rounded">
                  {match.matchScore}% Match Accuracy
                </span>
                <h6 className="fw-bold mb-1 text-white">{match.cargoName}</h6>
                <p className="text-muted small mb-0">
                  📍 {match.pickupCity} ➔ {match.dropCity}
                </p>
              </div>

              <div className="col-md-3 border-start border-end border-secondary border-opacity-25 px-3 my-2 my-md-0">
                <small className="text-muted d-block">Weight: <strong className="text-white">{match.weight} Tons</strong></small>
                <small className="text-muted d-block">Route Detour: <strong className="text-white">+{match.detourKm} km</strong></small>
              </div>

              <div className="col-md-2 text-md-center">
                <div className="text-emerald fs-5 fw-bold" style={{ color: '#10b981' }}>₹{match.payout}</div>
                <small className="text-muted" style={{ fontSize: '11px' }}>Saved {match.co2SavedKg}kg CO₂</small>
              </div>

              <div className="col-md-2 text-end">
                <button 
                  onClick={() => onBookMatch(match.id)}
                  className="btn btn-gradient-primary btn-sm w-100"
                >
                  Accept
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}