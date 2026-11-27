import { createContext, useContext, useState, useEffect } from 'react';
import API from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check Token on App Load / Refresh
  useEffect(() => {
    const checkLoggedIn = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const res = await API.get('/auth/me');
          setUser(res.data.user || res.data);
        } catch (err) {
          console.error("Token verification failed:", err);
          localStorage.removeItem('token');
          setUser(null);
        }
      }
      setLoading(false);
    };
    checkLoggedIn();
  }, []);

  // Login Function
  const login = async (email, password) => {
    const res = await API.post('/auth/login', { email, password });
    
    const token = res.data.token || res.data.accessToken;
    if (token) {
      localStorage.setItem('token', token);
      setUser(res.data.user || res.data);
    }
    return res.data;
  };

  // Register Function
  const register = async (name, email, password) => {
    const res = await API.post('/auth/register', { name, email, password });
    
    const token = res.data.token || res.data.accessToken;
    if (token) {
      localStorage.setItem('token', token);
      setUser(res.data.user || res.data);
    }
    return res.data;
  };

  // Logout Function
  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);