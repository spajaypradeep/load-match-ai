import React, { useState } from 'react';

export default function BusinessForm({ onSubmitCargoData }) {
  const [cargoData, setCargoData] = useState({
    businessName: 'Apex Logistics',
    cargoDescription: 'Industrial Machine Parts',
    pickupLocation: 'Bengaluru',
    dropLocation: 'Chennai',
    weight: '3',
    budget: '9500',
  });

  const handleChange = (e) => {
    setCargoData({ ...cargoData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmitCargoData) {
      onSubmitCargoData(cargoData);
    }
  };

  return (
    <div className="glass-card p-4">
      <h5 className="fw-bold mb-3 text-white">🏢 Post New Cargo Load</h5>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label text-muted small fw-semibold">Company / Business Name</label>
          <input
            type="text"
            name="businessName"
            className="form-control form-control-dark"
            value={cargoData.businessName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label text-muted small fw-semibold">Cargo Details</label>
          <input
            type="text"
            name="cargoDescription"
            className="form-control form-control-dark"
            value={cargoData.cargoDescription}
            onChange={handleChange}
            required
          />
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label text-muted small fw-semibold">Pickup City</label>
            <input
              type="text"
              name="pickupLocation"
              className="form-control form-control-dark"
              value={cargoData.pickupLocation}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label text-muted small fw-semibold">Drop City</label>
            <input
              type="text"
              name="dropLocation"
              className="form-control form-control-dark"
              value={cargoData.dropLocation}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label text-muted small fw-semibold">Weight (Tons)</label>
            <input
              type="number"
              name="weight"
              className="form-control form-control-dark"
              value={cargoData.weight}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label text-muted small fw-semibold">Budget Payout (₹)</label>
            <input
              type="number"
              name="budget"
              className="form-control form-control-dark"
              value={cargoData.budget}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <button type="submit" className="btn btn-gradient-primary w-100 mt-2">
          📦 Post Cargo Load to Network
        </button>
      </form>
    </div>
  );
}