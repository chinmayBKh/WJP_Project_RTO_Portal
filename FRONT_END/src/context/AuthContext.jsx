import React, { createContext, useContext, useEffect, useState } from 'react';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext(null);

const STORAGE_KEY = 'rto_auth';

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setToken(parsed.token || null);
        setRole(parsed.role || null);
        setUserId(parsed.userId || null);
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  useEffect(() => {
    if (!token) {
      localStorage.removeItem(STORAGE_KEY);
      return;
    }
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        token,
        role,
        userId
      })
    );
  }, [token, role, userId]);

  const login = (jwt, fallbackRole) => {
    try {
      const decoded = jwtDecode(jwt);
      const decodedRole =
        decoded.role || decoded.authorities?.[0]?.replace('ROLE_', '').toLowerCase() || fallbackRole;
      const decodedUserId = decoded.userId || decoded.id || decoded.subId;

      setToken(jwt);
      setRole(decodedRole);
      setUserId(decodedUserId || null);
      
      // Store in localStorage immediately
      localStorage.setItem('rto_auth', JSON.stringify({
        token: jwt,
        role: decodedRole,
        userId: decodedUserId
      }));
    } catch {
      setToken(jwt);
      setRole(fallbackRole || null);
      setUserId(null);
    }
  };

  const logout = () => {
    setToken(null);
    setRole(null);
    setUserId(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const value = {
    token,
    role,
    userId,
    isAuthenticated: !!token,
    login,
    logout,
    getToken: () => token,
    getRole: () => role,
    getUserId: () => userId
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}


