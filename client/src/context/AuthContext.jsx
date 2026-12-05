
import {
  createContext,
  useContext,
  useState,
  useEffect,
} from 'react';

import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      setLoading(false);
      return;
    }

    api.get('/auth/profile')
      .then((response) => {
        setUser(response.data);
      })
      .catch(() => {
        localStorage.removeItem('token');
        setUser(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  async function login(email, password) {
    const response = await api.post('/auth/login', {
      email,
      password,
    });

    const token =
      response.data.access_token ||
      response.data.accessToken;

    if (!token) {
      throw new Error('Login response did not contain a token');
    }

    localStorage.setItem('token', token);

    const profile = await api.get('/auth/profile');
    setUser(profile.data);

    return profile.data;
  }

  async function register(name, email, password) {
    return api.post('/auth/register', {
      name,
      email,
      password,
    });
  }

  function logout() {
    localStorage.removeItem('token');
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
