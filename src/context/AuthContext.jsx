/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('jobnova_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem('jobnova_token') || null;
  });

  // Helper to set user
  const authenticate = (userData, jwtToken) => {
    setUser(userData);
    setToken(jwtToken);
    localStorage.setItem('jobnova_user', JSON.stringify(userData));
    localStorage.setItem('jobnova_token', jwtToken);
  };

  const login = async (email, password) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.msg || 'Login failed');
      
      authenticate(data.user, data.token);
      return data.user;
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const registerUser = async (userData) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData) // name, email, password, role, companyName
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.msg || 'Registration failed');
      
      authenticate(data.user, data.token);
      return data.user;
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('jobnova_user');
    localStorage.removeItem('jobnova_token');
  };

  const updateProfile = async (updatedData) => {
    try {
      if (!token) throw new Error('No token');
      const res = await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        },
        body: JSON.stringify(updatedData)
      });
      const userRes = await res.json();
      if (!res.ok) throw new Error(userRes.msg || 'Profile update failed');

      const newData = { ...user, ...updatedData };
      setUser(newData);
      localStorage.setItem('jobnova_user', JSON.stringify(newData));
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register: registerUser, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);