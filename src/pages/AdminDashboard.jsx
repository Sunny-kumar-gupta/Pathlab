import React from 'react';
import { useApp } from '../context/AppContext';
import { Users, FlaskConical, DollarSign, Clock, Bell, Search, Plus } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import './PatientDashboard.css';
import './AdminDashboard.css';

const revenueData = [
  { day: 'Mon', value: 5200 },
  { day: 'Tue', value: 7100 },
  { day: 'Wed', value: 6300 },
  { day: 'Thu', value: 8900 },
  { day: 'Fri', value: 7600 },
  { day: 'Sat', value: 5800 },
  { day: 'Sun', value: 4200 },
];

const categories = [
  { label: 'Blood Tests', pct: 45, color: '#0d9488' },
  { label: 'Urine Tests', pct: 25, color: '#22c55e' },
  { label: 'Imaging', pct: 20, color: '#8b5cf6' },
  { label: 'Others', pct: 10, color: '#f59e0b' },
];

const patients = [
  { name: 'Emily Johnson', id: '#PAT-2847', test: 'Complete Blood Count', date: 'Apr 21, 2026', status: 'Pending' },
  { name: 'Michael Chen', id: '#PAT-2846', test: 'Lipid Profile', date: 'Apr 21, 2026', status: 'Processing' },
  { name: 'Sarah Williams', id: '#PAT-2845', test: 'Thyroid Panel', date: 'Apr 20, 2026', status: 'Completed' },
];

const AdminDashboard = () => {
  const { setSidebarPage } = useApp();

  return (
    <div className="page-content animate-in">
      <div className="topbar">
        <div>
          <h1>Admin Dashboard</h1>
          <p className="topbar-date">Monday, April 21, 2026</p>
        </div>
        <div className="topbar-right">
          <div className="search-bar">
            <Search size={16} />
            <input placeholder="Search patients, tests..." />
          </div>
          <button className="icon-btn notification-btn">
            <Bell size={18} />
            <span className="notif-dot" />
          </button>
        </div>
      </div>

      {/* STATS */}
      <div className="stats-grid" style={{ marginTop: 8 }}>
        {[
          { label: 'Total Patients', value: '12,847', sub: '+12.5% from last month', icon: <Users size={20} />, color: '#e0f2fe', iconColor: '#0284c7', subColor: '#16a34a' },
          { label: 'Tests Today', value: '142', sub: '+8.2% from yesterday', icon: <FlaskConical size={20} />, color: '#dcfce7', iconColor: '#16a34a', subColor: '#16a34a' },
          { label: 'Revenue', value: '$48,392', sub: '+24.3% this month', icon: <DollarSign size={20} />, color: '#ede9fe', iconColor: '#7c3aed', subColor: '#16a34a' },
          { label: 'Pending Reports', value: '28', sub: 'Requires attention', icon: <Clock size={20} />, color: '#fef3c7', iconColor: '#d97706', subColor: '#d97706' },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div>
              <p className="stat-card-label">{s.label}</p>
              <p className="stat-card-value">{s.value}</p>
              <p className="stat-card-sub" style={{ color: s.subColor }}>{s.sub}</p>
            </div>
            <div className="stat-card-icon" style={{ background: s.color, color: s.iconColor }}>
              {s.icon}
            </div>
          </div>
        ))}
      </div>

      {/* CHARTS ROW */}
      <div className="charts-row">
        {/* Revenue Chart */}
        <div className="section-card chart-card">
          <div className="section-card-header">
            <h3>Revenue Overview</h3>
            <div className="chart-tabs">
              <button className="chart-tab active">Weekly</button>
              <button className="chart-tab">Monthly</button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={revenueData} barSize={28}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis hide />
              <Tooltip
                contentStyle={{ background: '#1e293b', border: 'none', borderRadius: 10, color: '#fff', fontSize: 13 }}
                cursor={{ fill: 'rgba(13,148,136,0.08)' }}
                formatter={(v) => [`$${v.toLocaleString()}`, 'Revenue']}
              />
              <Bar dataKey="value" fill="#0d9488" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Test Categories */}
        <div className="section-card categories-card">
          <h3 className="section-card-title">Test Categories</h3>
          <div className="categories-list">
            {categories.map((c, i) => (
              <div key={i} className="category-item">
                <div className="category-header">
                  <span className="category-label">{c.label}</span>
                  <span className="category-pct">{c.pct}%</span>
                </div>
                <div className="category-bar-bg">
                  <div className="category-bar-fill" style={{ width: `${c.pct}%`, background: c.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RECENT PATIENTS */}
      <div className="section-card">
        <div className="section-card-header">
          <h3>Recent Patients</h3>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn-outline-sm">Filter</button>
            <button className="btn-teal-sm" onClick={() => setSidebarPage('patients')}>
              <Plus size={14} /> Add Patient
            </button>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>PATIENT NAME</th>
              <th>PATIENT ID</th>
              <th>TEST TYPE</th>
              <th>DATE</th>
              <th>STATUS</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p, i) => (
              <tr key={i}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div className="patient-avatar" style={{ background: ['#dbeafe', '#dcfce7', '#ede9fe'][i] }}>
                      {p.name.charAt(0)}
                    </div>
                    <span className="test-name">{p.name}</span>
                  </div>
                </td>
                <td className="text-slate">{p.id}</td>
                <td>{p.test}</td>
                <td className="text-slate">{p.date}</td>
                <td>
                  <span className={`status-badge status-${p.status.toLowerCase()}`}>{p.status}</span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="action-btn">View</button>
                    <button className="action-btn">Edit</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
