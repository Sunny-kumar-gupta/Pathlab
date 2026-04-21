import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import AppLayout from './components/AppLayout';
import './index.css';

const AppRouter = () => {
  const { currentPage, userRole } = useApp();

  if (userRole && (currentPage === 'patientDashboard' || currentPage === 'adminDashboard')) {
    return <AppLayout />;
  }

  switch (currentPage) {
    case 'login': return <LoginPage />;
    default: return <LandingPage />;
  }
};

const App = () => (
  <AppProvider>
    <AppRouter />
  </AppProvider>
);

export default App;
