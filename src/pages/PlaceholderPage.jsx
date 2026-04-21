import React from 'react';
import './PatientDashboard.css';

const PlaceholderPage = ({ title, icon }) => (
  <div className="page-content animate-in">
    <div className="topbar">
      <h1>{title}</h1>
    </div>
    <div style={{
      background: '#fff',
      border: '1px solid var(--border)',
      borderRadius: 16,
      padding: '80px 40px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 16,
      textAlign: 'center',
    }}>
      <div style={{ fontSize: 56 }}>{icon}</div>
      <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--navy)' }}>{title}</h3>
      <p style={{ color: 'var(--slate)', fontSize: 15, maxWidth: 380 }}>
        This section is ready for implementation. Explore the other pages to see the full PathLab UI.
      </p>
    </div>
  </div>
);

export default PlaceholderPage;
