// User login state manage and store tokens
import React, { createContext, useState, useContext, useEffect } from 'react';
import { authService } from '../services/auth';

const AuthContext = createContext(); // global data store and share

// get user / login / logout access
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // chek user = login user info
  const [loading, setLoading] = useState(true); // check if loading user info

  // run when page reload
  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      // You could validate token here
      setUser({ token });
    }
    setLoading(false);
  }, []);

  // call to backend
  const login = async (email, password) => {
    const response = await authService.login(email, password);
    localStorage.setItem('access_token', response.access_token); // save token localstorage
    localStorage.setItem('refresh_token', response.refresh_token); // save refresh token localstorage
    setUser({ token: response.access_token }); // set user
    return response;
  };

  //call backend and return data to register api
  const register = async (name, email, password) => {
    const response = await authService.register(name, email, password);
    return response;
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setUser(null);
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};