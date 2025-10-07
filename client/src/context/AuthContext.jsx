import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { jwtDecode } from 'jwt-decode';
import authService from '../services/authService';
const AuthContext = createContext();
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshTimer, setRefreshTimer] = useState(null);

  const scheduleTokenRefresh = useCallback((token) => {
    try {
      const decoded = jwtDecode(token);
      const expiresAt = decoded.exp * 1000;
      const now = Date.now();
      const timeout = expiresAt - now - 60000; // Refresh 1 minute before expiry
      if (timeout > 0) {
        if (refreshTimer) clearTimeout(refreshTimer);
        const timer = setTimeout(() => {
          refreshAuthToken();
        }, timeout);
        setRefreshTimer(timer);
      }
    } catch (error) {
      console.error('Failed to schedule token refresh:', error);
    }
  }, [refreshTimer]);

  const refreshAuthToken = useCallback(async () => {
    try {
      const newToken = await authService.refreshToken();
      localStorage.setItem('token', newToken);
      const decoded = jwtDecode(newToken);
      setUser(decoded);
      scheduleTokenRefresh(newToken);
    } catch (error) {
      console.error('Token refresh failed:', error);
      logout();
    }
  }, [scheduleTokenRefresh]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUser(decoded);
        scheduleTokenRefresh(token);
      } catch (error) {
        console.error('Invalid token:', error);
        localStorage.removeItem('token');
      }
    }
    setLoading(false);
    return () => {
      if (refreshTimer) clearTimeout(refreshTimer);
    };
  }, []);

  const login = async (credentials) => {
    const response = await authService.login(credentials);
    const { token, user: userData } = response;
    localStorage.setItem('token', token);
    setUser(userData);
    scheduleTokenRefresh(token);
  };

  const signup = async (userData) => {
    await authService.signup(userData);
    await login({ email: userData.email, password: userData.password });
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    if (refreshTimer) clearTimeout(refreshTimer);
  };

  const updateUser = (updatedUserData) => {
    setUser(prevUser => ({
      ...prevUser,
      ...updatedUserData,
    }));
  };

  const isAdmin = user?.role === 'ADMIN';

  const value = {
    user,
    login,
    signup,
    logout,
    updateUser,
    loading,
    isAdmin,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
