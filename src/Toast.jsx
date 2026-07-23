import React, { useEffect } from 'react';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  if (!message) return null;

  return (
    <div
      className="position-fixed bottom-0 end-0 p-3"
      style={{ zIndex: 9999 }}
    >
      <div
        className="toast show p-3"
        style={{
          background: type === 'success' ? '#064e3b' : '#312e81',
          border: `1px solid ${type === 'success' ? '#10b981' : '#6366f1'}`,
          borderRadius: '12px',
          color: '#ffffff',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        }}
      >
        <div className="d-flex align-items-center justify-content-between gap-3">
          <div className="fw-bold">{message}</div>
          <button
            type="button"
            className="btn-close btn-close-white"
            onClick={onClose}
          ></button>
        </div>
      </div>
    </div>
  );
}