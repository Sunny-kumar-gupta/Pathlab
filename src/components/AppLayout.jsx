import React from 'react';
import { useApp } from '../context/AppContext';
import Sidebar from '../components/Sidebar';
import PatientDashboard from '../pages/PatientDashboard';
import AdminDashboard from '../pages/AdminDashboard';
import BookTest from '../pages/BookTest';
import Reports from '../pages/Reports';
import Billing from '../pages/Billing';
import PlaceholderPage from '../pages/PlaceholderPage';
import './AppLayout.css';

const AppLayout = () => {
  const { userRole, sidebarPage } = useApp();
  const isAdmin = userRole === 'admin';

  const renderPage = () => {
    if (isAdmin) {
      switch (sidebarPage) {
        case 'dashboard': return <AdminDashboard />;
        case 'billing': return <Billing />;
        case 'patients': return <PlaceholderPage title="Patients" icon="👥" />;
        case 'testManagement': return <PlaceholderPage title="Test Management" icon="🧪" />;
        case 'sampleCollection': return <PlaceholderPage title="Sample Collection" icon="🚐" />;
        case 'reports': return <PlaceholderPage title="Reports" icon="📊" />;
        case 'analytics': return <PlaceholderPage title="Analytics" icon="📈" />;
        case 'settings': return <PlaceholderPage title="Settings" icon="⚙️" />;
        default: return <AdminDashboard />;
      }
    } else {
      switch (sidebarPage) {
        case 'dashboard': return <PatientDashboard />;
        case 'bookTest': return <BookTest />;
        case 'reports': return <Reports />;
        case 'history': return <PlaceholderPage title="Test History" icon="🕒" />;
        case 'payments': return <Billing />;
        case 'profile': return <PlaceholderPage title="Profile" icon="👤" />;
        case 'settings': return <PlaceholderPage title="Settings" icon="⚙️" />;
        default: return <PatientDashboard />;
      }
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-main">
        {renderPage()}
      </main>
    </div>
  );
};

export default AppLayout;
