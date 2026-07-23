import React from 'react';

export default function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav className="navbar navbar-expand-lg py-3 px-4" style={{ background: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(10px)', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container-fluid">
        {/* BRAND LOGO */}
        <a className="navbar-brand d-flex align-items-center text-white fw-bold fs-4" href="#home">
          <div className="rounded-3 p-2 me-2 d-flex align-items-center justify-content-center" style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)', width: '38px', height: '38px' }}>
            ⚡
          </div>
          <span>LoadMatch <span className="fs-6 px-2 py-1 rounded-pill badge-soft-primary ms-1">AI 2.0</span></span>
        </a>

        {/* ROLE SWITCHER PILLS */}
        <div className="d-flex align-items-center gap-2 ms-auto">
          <div className="p-1 rounded-pill d-flex" style={{ background: 'rgba(30, 41, 59, 0.8)', border: '1px solid var(--border-color)' }}>
            <button
              className={`btn btn-sm rounded-pill px-3 py-2 fw-semibold transition ${
                activeTab === 'transporter' ? 'btn-gradient-primary' : 'text-white border-0'
              }`}
              onClick={() => setActiveTab('transporter')}
            >
              🚚 Driver Portal
            </button>
            <button
              className={`btn btn-sm rounded-pill px-3 py-2 fw-semibold transition ${
                activeTab === 'business' ? 'btn-gradient-primary' : 'text-white border-0'
              }`}
              onClick={() => setActiveTab('business')}
            >
              🏢 MSME Cargo Portal
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}