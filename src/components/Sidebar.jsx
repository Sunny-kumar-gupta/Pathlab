import React from 'react';
import { useApp } from '../context/AppContext';
import { FlaskConical, LayoutDashboard, PlusCircle, FileText, Clock, CreditCard, User, Settings, LogOut, Users, TestTube, Truck, BarChart3 } from 'lucide-react';
import './Sidebar.css';

const patientNav = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { id: 'bookTest', label: 'Book Test', icon: <PlusCircle size={18} /> },
  { id: 'reports', label: 'My Reports', icon: <FileText size={18} /> },
  { id: 'history', label: 'Test History', icon: <Clock size={18} /> },
  { id: 'payments', label: 'Payments', icon: <CreditCard size={18} /> },
  { id: 'profile', label: 'Profile', icon: <User size={18} /> },
  { id: 'settings', label: 'Settings', icon: <Settings size={18} /> },
];

const adminNav = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { id: 'patients', label: 'Patients', icon: <Users size={18} /> },
  { id: 'testManagement', label: 'Test Management', icon: <TestTube size={18} /> },
  { id: 'sampleCollection', label: 'Sample Collection', icon: <Truck size={18} /> },
  { id: 'reports', label: 'Reports', icon: <FileText size={18} /> },
  { id: 'billing', label: 'Billing & Invoices', icon: <CreditCard size={18} /> },
  { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={18} /> },
  { id: 'settings', label: 'Settings', icon: <Settings size={18} /> },
];

const Sidebar = () => {
  const { userRole, logout, sidebarPage, setSidebarPage } = useApp();
  const nav = userRole === 'admin' ? adminNav : patientNav;
  const isAdmin = userRole === 'admin';

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon"><FlaskConical size={18} /></div>
        <div>
          <span className="logo-text">PathLab</span>
          {isAdmin && <span className="admin-badge">Admin Portal</span>}
        </div>
      </div>

      <nav className="sidebar-nav">
        {nav.map(item => (
          <button
            key={item.id}
            className={`nav-item ${sidebarPage === item.id ? 'active' : ''}`}
            onClick={() => setSidebarPage(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="user-avatar" style={{ background: isAdmin ? '#ddd6fe' : '#ccfbf1' }}>
            {isAdmin ? 'S' : 'J'}
          </div>
          <div className="user-info">
            <span className="user-name">{isAdmin ? 'Dr. Sarah Wilson' : 'John Doe'}</span>
            <span className="user-role">{isAdmin ? 'Lab Admin' : 'Patient'}</span>
          </div>
        </div>
        <button className="logout-btn" onClick={logout}>
          <LogOut size={16} />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
