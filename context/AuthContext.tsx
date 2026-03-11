import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Role } from '../types';
import api from '../src/api/axios';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: any) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkLoggedIn = async () => {
      const storedUser = localStorage.getItem('hcms_user');
      if (storedUser) {
        const { token } = JSON.parse(storedUser);
        if (token) {
          try {
            // Verify token and get fresh user data
            const res = await api.get('/auth/me');
            // Merge token with user data since /me doesn't return token
            setUser({ ...res.data, token });
          } catch (err) {
            console.error("Token verification failed:", err);
            localStorage.removeItem('hcms_user');
            setUser(null);
          }
        }
      }
      setLoading(false);
    };

    checkLoggedIn();
  }, []);

  const login = async (email: string, password: string) => {
    setError(null);
    try {
      const res = await api.post('/auth/login', { email, password });
      const userData = res.data;
      // Ensure id exists (handle _id from backend)
      const formattedUser = {
        ...userData,
        id: userData.id || userData._id
      };
      setUser(formattedUser);
      localStorage.setItem('hcms_user', JSON.stringify(formattedUser));
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
      throw err;
    }
  };

  const register = async (userData: any) => {
    setError(null);
    try {
      const res = await api.post('/auth/register', userData);
      const newUserData = res.data;
      // Ensure id exists
      const formattedUser = {
        ...newUserData,
        id: newUserData.id || newUserData._id
      };
      setUser(formattedUser);
      localStorage.setItem('hcms_user', JSON.stringify(formattedUser));
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed');
      throw err;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hcms_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user, loading, error }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
