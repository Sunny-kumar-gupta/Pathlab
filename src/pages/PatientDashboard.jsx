import React from 'react';
import { useApp } from '../context/AppContext';
import { FlaskConical, Clock, CheckCircle2, CreditCard, Bell, Search, Download, Eye } from 'lucide-react';
import './PatientDashboard.css';

const recentTests = [
  { name: 'Complete Blood Count', date: 'Apr 20, 2026', status: 'Completed', result: 'Normal', resultClass: 'normal' },
  { name: 'Lipid Profile', date: 'Apr 18, 2026', status: 'Completed', result: 'Attention', resultClass: 'attention' },
  { name: 'Thyroid Function Test', date: 'Apr 15, 2026', status: 'Processing', result: 'Pending', resultClass: 'pending' },
  { name: 'HbA1c Test', date: 'Apr 12, 2026', status: 'Completed', result: 'Normal', resultClass: 'normal' },
];

const PatientDashboard = () => {
  const { setSidebarPage } = useApp();

  return (
    <div className="page-content animate-in">
      {/* TOP BAR */}
      <div className="topbar">
        <h1>Dashboard</h1>
        <div className="topbar-right">
          <div className="search-bar">
            <Search size={16} />
            <input placeholder="Search tests, reports..." />
          </div>
          <button className="icon-btn"><Bell size={18} /></button>
        </div>
      </div>

      {/* WELCOME BANNER */}
      <div className="welcome-banner">
        <div className="welcome-text">
          <h2>Welcome back, John!</h2>
          <p>Your next appointment is scheduled for <strong>April 25, 2026</strong> at <strong>10:00 AM</strong></p>
        </div>
        <button className="btn-primary-sm" onClick={() => setSidebarPage('bookTest')}>Book New Test</button>
      </div>

      {/* STATS */}
      <div className="stats-grid">
        {[
          { label: 'Total Tests', value: '24', icon: <FlaskConical size={20} />, color: '#e0f2fe', iconColor: '#0284c7' },
          { label: 'Pending', value: '2', icon: <Clock size={20} />, color: '#fef3c7', iconColor: '#d97706' },
          { label: 'Completed', value: '22', icon: <CheckCircle2 size={20} />, color: '#dcfce7', iconColor: '#16a34a' },
          { label: 'Total Spent', value: '$1,240', icon: <CreditCard size={20} />, color: '#ede9fe', iconColor: '#7c3aed' },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div>
              <p className="stat-card-label">{s.label}</p>
              <p className="stat-card-value">{s.value}</p>
            </div>
            <div className="stat-card-icon" style={{ background: s.color, color: s.iconColor }}>
              {s.icon}
            </div>
          </div>
        ))}
      </div>

      {/* RECENT TESTS */}
      <div className="section-card">
        <div className="section-card-header">
          <h3>Recent Test Results</h3>
          <button className="link-btn-teal" onClick={() => setSidebarPage('reports')}>View All</button>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>TEST NAME</th>
              <th>DATE</th>
              <th>STATUS</th>
              <th>RESULT</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {recentTests.map((t, i) => (
              <tr key={i}>
                <td className="test-name">{t.name}</td>
                <td className="text-slate">{t.date}</td>
                <td>
                  <span className={`status-badge status-${t.status.toLowerCase()}`}>{t.status}</span>
                </td>
                <td>
                  <span className={`result-text result-${t.resultClass}`}>{t.result}</span>
                </td>
                <td>
                  {t.status === 'Completed' ? (
                    <button className="action-btn" onClick={() => setSidebarPage('reports')}>
                      <Download size={14} /> Download
                    </button>
                  ) : (
                    <button className="action-btn action-btn-outline" onClick={() => setSidebarPage('reports')}>
                      <Eye size={14} /> View
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PatientDashboard;
