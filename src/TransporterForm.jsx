import React, { useState } from 'react';

export default function TransporterForm({ onSubmitDriverData }) {
  const [formData, setFormData] = useState({
    driverName: '',
    truckType: 'Flatbed (10 Ton)',
    startCity: '',
    endCity: '',
    availableCapacity: '',
  });

  // QUICK DEMO MODE PRE-FILL
  const handleLoadDemoData = () => {
    setFormData({
      driverName: 'Ajay Logistics (Demo Driver)',
      truckType: 'Flatbed (10 Ton)',
      startCity: 'Bengaluru',
      endCity: 'Chennai',
      availableCapacity: '5',
    });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitDriverData(formData);
  };

  return (
    <div className="glass-card p-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="fw-bold mb-0 text-white">🚚 Driver Route Portal</h5>
        <button
          type="button"
          onClick={handleLoadDemoData}
          className="btn btn-sm btn-outline-warning rounded-pill px-3"
          style={{ fontSize: '12px', fontWeight: '700' }}
        >
          ⚡ Load Demo Data
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label text-muted small fw-semibold">Driver / Fleet Name</label>
          <input
            type="text"
            name="driverName"
            className="form-control form-control-dark"
            value={formData.driverName}
            onChange={handleChange}
            placeholder="e.g. Ajay Logistics"
            required
          />
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label text-muted small fw-semibold">Origin</label>
            <input
              type="text"
              name="startCity"
              className="form-control form-control-dark"
              value={formData.startCity}
              onChange={handleChange}
              placeholder="Origin City"
              required
            />
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label text-muted small fw-semibold">Destination</label>
            <input
              type="text"
              name="endCity"
              className="form-control form-control-dark"
              value={formData.endCity}
              onChange={handleChange}
              placeholder="Destination City"
              required
            />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label text-muted small fw-semibold">Truck Specs</label>
            <select
              name="truckType"
              className="form-select form-select-dark"
              value={formData.truckType}
              onChange={handleChange}
            >
              <option value="Flatbed (10 Ton)">Flatbed (10 Ton)</option>
              <option value="Container (14 Ton)">Container (14 Ton)</option>
              <option value="Mini Truck (2 Ton)">Mini Truck (2 Ton)</option>
            </select>
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label text-muted small fw-semibold">Capacity (Tons)</label>
            <input
              type="number"
              name="availableCapacity"
              className="form-control form-control-dark"
              value={formData.availableCapacity}
              onChange={handleChange}
              placeholder="Available Capacity"
              required
            />
          </div>
        </div>

        <button type="submit" className="btn btn-gradient-primary w-100 mt-2">
          ⚡ Match Return Cargo via AI
        </button>
      </form>
    </div>
  );
}