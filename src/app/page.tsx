'use client';

import { useState } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  return (
    <main>
      {isAuthenticated ? <Dashboard /> : <Login onLogin={handleLogin} />}
    </main>
  );
}
