// src/App.jsx
import React from 'react';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';

const App = () => {
  return (
    <MainLayout>
      <Dashboard />
    </MainLayout>
  );
};

export default App;