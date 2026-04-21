import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [currentPage, setCurrentPage] = useState('landing');
  const [userRole, setUserRole] = useState(null); // 'patient' | 'admin'
  const [sidebarPage, setSidebarPage] = useState('dashboard');

  const login = (role) => {
    setUserRole(role);
    setCurrentPage(role === 'admin' ? 'adminDashboard' : 'patientDashboard');
    setSidebarPage('dashboard');
  };

  const logout = () => {
    setUserRole(null);
    setCurrentPage('landing');
  };

  return (
    <AppContext.Provider value={{ currentPage, setCurrentPage, userRole, login, logout, sidebarPage, setSidebarPage }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
