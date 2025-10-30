import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('agri_user');
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setIsLoading(false);
  }, []);

  const login = async (email, password, role) => {
    const mockUser = {
      id: '1',
      email,
      role,
      name: email.split('@')[0],
      verified: true,
      created_at: new Date().toISOString(),
    };
    setUser(mockUser);
    localStorage.setItem('agri_user', JSON.stringify(mockUser));
  };

  const signup = async (email, password, role, name) => {
    const mockUser = {
      id: '1',
      email,
      role,
      name,
      verified: false,
      created_at: new Date().toISOString(),
    };
    setUser(mockUser);
    localStorage.setItem('agri_user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('agri_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
