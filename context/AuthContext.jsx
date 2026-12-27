


"use client"; // Required for Next.js App Router context

import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    if (typeof window === 'undefined') return null;

    try {
      const storedUser = localStorage.getItem('omnimart_user');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      console.error("Error reading user from local storage", error);
      return null;
    }
  });

  const signup = (name, email, password) => {
    const existingUsers = JSON.parse(localStorage.getItem('omnimart_all_users')) || [];
    
    if (existingUsers.some(u => u.email === email)) {
      alert("User with this email already exists! Please log in.");
      return;
    }

    const newUser = {
      id: Math.random().toString(36).substring(2, 9),
      name,
      email,
      password
    };

    existingUsers.push(newUser);
    localStorage.setItem('omnimart_all_users', JSON.stringify(existingUsers));
    setUser(newUser);
    localStorage.setItem('omnimart_user', JSON.stringify(newUser));
  };

  const login = (email, password) => {
    const existingUsers = JSON.parse(window.localStorage.getItem('omnimart_all_users')) || [];
    const foundUser = existingUsers.find(u => u.email === email);

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('omnimart_user', JSON.stringify(foundUser));
    } else {
      alert("User not found! Please sign up first.");
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('omnimart_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
