import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

// Base backend URL config
const BACKEND_URL = 'http://localhost:5000/api';

// Configure Axios to always send cookies for credentials-based auth (httpOnly cookie storage)
axios.defaults.withCredentials = true;

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if user is already logged in on mount
  useEffect(() => {
    checkUserSession();
  }, []);

  const checkUserSession = async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/auth/me`);
      if (res.data && res.data.user) {
        setUser(res.data.user);
      } else {
        setUser(null);
      }
    } catch (err) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (username, password) => {
    setError(null);
    try {
      const res = await axios.post(`${BACKEND_URL}/auth/login`, { username, password });
      if (res.data && res.data.user) {
        setUser(res.data.user);
        return { success: true };
      }
      return { success: false, error: 'Login failed' };
    } catch (err) {
      const errMsg = err.response?.data?.error || 'Invalid username or password';
      setError(errMsg);
      return { success: false, error: errMsg };
    }
  };

  const register = async (username, password) => {
    setError(null);
    try {
      const res = await axios.post(`${BACKEND_URL}/auth/signup`, { username, password });
      return { success: true, message: res.data.message };
    } catch (err) {
      const errMsg = err.response?.data?.error || 'Registration failed';
      setError(errMsg);
      return { success: false, error: errMsg };
    }
  };

  const logout = async () => {
    try {
      await axios.post(`${BACKEND_URL}/auth/logout`);
    } catch (err) {
      console.error('Logout error on server:', err);
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        login,
        register,
        logout,
        checkUserSession
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
