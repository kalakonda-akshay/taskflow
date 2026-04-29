import React, { createContext, useContext, useState, useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { isValidEmail } from '../utils/helpers';

const AuthContext = createContext(null);

const DEMO_USER = {
  id: 'demo-user',
  name: 'Demo User',
  email: 'demo@taskflow.com',
  password: 'demo1234',
};

export function AuthProvider({ children }) {
  const [users, setUsers] = useLocalStorage('tf_users', [DEMO_USER]);
  const [currentUser, setCurrentUser] = useLocalStorage('tf_current_user', null);
  const [loading, setLoading] = useState(false);

  /** Register a new user */
  const register = ({ name, email, password }) => {
    if (!name.trim()) return { error: 'Name is required.' };
    if (!isValidEmail(email)) return { error: 'Please enter a valid email.' };
    if (password.length < 6) return { error: 'Password must be at least 6 characters.' };

    const exists = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return { error: 'An account with this email already exists.' };

    const newUser = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: email.toLowerCase(),
      password,
    };

    setUsers((prev) => [...prev, newUser]);

    // Auto-login after register (don't store password in currentUser)
    const { password: _pw, ...safeUser } = newUser;
    setCurrentUser(safeUser);
    return { success: true, user: safeUser };
  };

  /** Login an existing user */
  const login = ({ email, password }) => {
    if (!email || !password) return { error: 'Please fill in all fields.' };

    const user = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!user) return { error: 'Invalid email or password.' };

    const { password: _pw, ...safeUser } = user;
    setCurrentUser(safeUser);
    return { success: true, user: safeUser };
  };

  /** Logout */
  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, logout, register, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
