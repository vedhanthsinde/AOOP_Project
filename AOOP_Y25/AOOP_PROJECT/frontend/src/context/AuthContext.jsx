import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService, walletService, userService } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [wallet, setWallet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // Fetch current wallet details
  const fetchWallet = useCallback(async () => {
    try {
      const response = await walletService.getWallet();
      if (response && response.data) {
        setWallet(response.data);
      }
    } catch (err) {
      console.warn('Could not fetch wallet details:', err.message);
    }
  }, []);

  // Fetch current user and initialize session
  const checkAuthStatus = useCallback(async () => {
    try {
      setLoading(true);
      const response = await authService.getCurrentUser();
      if (response && response.data) {
        setUser(response.data);
        await fetchWallet();
      } else {
        setUser(null);
        setWallet(null);
      }
    } catch (err) {
      setUser(null);
      setWallet(null);
    } finally {
      setLoading(false);
    }
  }, [fetchWallet]);

  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus]);

  // Login handler
  const login = async (email, password, rememberMe = false) => {
    setAuthError(null);
    try {
      const response = await authService.login({ email, password, rememberMe });
      if (response && response.data && response.data.user) {
        setUser(response.data.user);
        await fetchWallet();
        return response.data.user;
      }
    } catch (err) {
      setAuthError(err.message);
      throw err;
    }
  };

  // Register handler
  const register = async (userData) => {
    setAuthError(null);
    try {
      const response = await authService.register(userData);
      if (response && response.data) {
        setUser(response.data);
        await fetchWallet();
        return response.data;
      }
    } catch (err) {
      setAuthError(err.message);
      throw err;
    }
  };

  // Logout handler
  const logout = async () => {
    try {
      await authService.logout();
    } catch (err) {
      console.warn('Logout API error:', err.message);
    } finally {
      setUser(null);
      setWallet(null);
    }
  };

  // Refresh profile information
  const refreshProfile = async () => {
    try {
      const res = await userService.getProfile();
      if (res && res.data) {
        setUser(res.data);
      }
    } catch (err) {
      console.warn('Failed to refresh profile:', err.message);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        wallet,
        loading,
        authError,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        refreshWallet: fetchWallet,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
