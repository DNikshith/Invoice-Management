  import React, { useContext, useMemo } from 'react';
  import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
  import { AuthProvider, AuthContext } from './AuthContext';
  import Dashboard from './Dashboard';
  import Login from './Login';
  import Signup from './Signup';

  function isValidJwt(token) {
    if (!token || token === 'undefined' || typeof token !== 'string') return false;
    const parts = token.split('.');
    if (parts.length !== 3) return false;
    try {
      const payload = JSON.parse(atob(parts[1]));
      if (payload?.exp && Date.now() >= payload.exp * 1000) return false;
      return true;
    } catch {
      return false;
    }
  }

  function AppRoutes() {
    const { token } = useContext(AuthContext);
    const loggedIn = useMemo(() => isValidJwt(token), [token]);

    return (
      <Routes>
        <Route
          path="/dashboard"
          element={loggedIn ? <Dashboard /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/login"
          element={loggedIn ? <Navigate to="/dashboard" replace /> : <Login />}
        />
        <Route
          path="/signup"
          element={loggedIn ? <Navigate to="/dashboard" replace /> : <Signup />}
        />

      
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    );
  }

  export default function App() {
    return (
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    );
  }
