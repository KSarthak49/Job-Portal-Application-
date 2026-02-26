/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('jobnova_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // 2. Update Login to save to Local Storage
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('jobnova_user', JSON.stringify(userData));
  };

  // 3. Update Logout to clear from Local Storage
  const logout = () => {
    setUser(null);
    localStorage.removeItem('jobnova_user');
  };

  // 4. Update Profile to save updated info
  const updateProfile = (updatedData) => {
    const newData = { ...user, ...updatedData };
    setUser(newData);
    localStorage.setItem('jobnova_user', JSON.stringify(newData));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);