import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  const [token, setToken] =
    useState(localStorage.getItem('token'));

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const checkAuth = async () => {

      try {
        const savedToken =
          localStorage.getItem('token');

        const savedUser =
          localStorage.getItem('user');

        if (savedToken && savedUser && savedUser !== 'undefined') {
          setToken(savedToken);
          setUser(JSON.parse(savedUser));
        }
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();

  }, []);

  const login = async (email, password) => {

    try {

      await new Promise(resolve => setTimeout(resolve, 800));

      const dummyUsers = [
        {
          id: 1,
          name: 'Muhaammad Bagas Ramadhan',
          email: 'admin@example.com',
          password: 'password123',
          role: 'admin'
        },
        {
          id: 2,
          name: 'Rama',
          email: 'guest@example.com',
          password: 'guest123',
          role: 'user'
        }
      ];

      const userData = dummyUsers.find(
        u => u.email === email && u.password === password
      );

      if (!userData) {
        throw new Error('Email atau password salah');
      }

    
      const dummyToken = `dummy-token-${btoa(email)}`;

      const { password: _, ...userWithoutPassword } = userData;

      localStorage.setItem('token', dummyToken);
      localStorage.setItem(
        'user',
        JSON.stringify(userWithoutPassword)
      );

      setToken(dummyToken);
      setUser(userWithoutPassword);

      return { success: true };

    } catch (error) {
      const message = error.message || 'Login gagal';
      return { success: false, message };
    }
  };

  const logout = async () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    loading,
    isAuthenticated: !!token,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {

  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuth harus digunakan di dalam AuthProvider'
    );
  }

  return context;
};