import React, { useState } from 'react';
import Navbar from './Navbar';
import TransporterForm from './TransporterForm';
import BusinessForm from './BusinessForm';
import MatchList from './MatchList';
import RouteMap from './RouteMap';
import Toast from './Toast';

export default function App() {
  const [activeTab, setActiveTab] = useState('transporter');
  const [matches, setMatches] = useState([]);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
  };

  const handleDriverSubmit = async (formData) => {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/match-loads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      setMatches(data.matches || []);
      showToast(`⚡ AI route calculated! Found ${data.matches?.length || 0} matching loads.`);
    } catch (err) {
      showToast('⚠️ Could not connect to Python backend. Ensure server is running.');
    }
  };

  const handleCargoSubmit = (cargoData) => {
    const newMatch = {
      id: Date.now(),
      cargoName: cargoData.cargoDescription || 'General Cargo',
      pickupCity: cargoData.pickupLocation || 'Origin',
      dropCity: cargoData.dropLocation || 'Destination',
      weight: parseFloat(cargoData.weight) || 2,
      detourKm: 1.2,
      matchScore: 96,
      co2SavedKg: (parseFloat(cargoData.weight) || 2) * 19.2,
      payout: parseFloat(cargoData.budget) || 9000,
    };

    setMatches((prev) => [newMatch, ...prev]);
    showToast(`📦 New cargo listed! Posted by ${cargoData.businessName}`);
  };

  const handleBookMatch = (id) => {
    setMatches((prev) => prev.filter((m) => m.id !== id));
    showToast(`🎉 Load #${id} booked! Confirmation sent to driver & shipper.`);
  };

  return (
    <div className="min-vh-100 pb-5" style={{ background: '#090d16', color: '#fff' }}>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="container mt-4">
        <div className="row g-4">
          <div className="col-lg-5">
            {activeTab === 'transporter' ? (
              <TransporterForm onSubmitDriverData={handleDriverSubmit} />
            ) : (
              <BusinessForm onSubmitCargoData={handleCargoSubmit} />
            )}
          </div>

          <div className="col-lg-7">
            <RouteMap />
            <MatchList matches={matches} onBookMatch={handleBookMatch} />
          </div>
        </div>
      </div>

      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </div>
  );
}