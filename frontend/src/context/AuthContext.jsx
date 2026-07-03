import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext(null);

export const getCookie = (name) => {
  let cookieValue = null;
  if (document.cookie && document.cookie !== '') {
    const cookies = document.cookie.split(';');
    for (let i = 0; i < cookies.length; i++) {
      const cookie = cookies[i].trim();
      if (cookie.substring(0, name.length + 1) === (name + '=')) {
        cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const checkAuthStatus = async () => {
    try {
      const response = await fetch('/api/auth/status/');
      if (response.ok) {
        const data = await response.json();
        if (data.isAuthenticated) {
          setUser({
            username: data.username,
            email: data.email,
            first_name: data.first_name,
            last_name: data.last_name,
            phone: data.phone,
            is_staff: data.is_staff,
          });
          setIsAuthenticated(true);
        } else {
          setUser(null);
          setIsAuthenticated(false);
        }
      }
    } catch (err) {
      console.error('Failed to retrieve authentication status', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const login = async (username, password) => {
    setError(null);
    try {
      const response = await fetch('/api/auth/login/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': getCookie('csrftoken') || '',
        },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();
      if (response.ok && data.status === 'success') {
        setUser(data.user);
        setIsAuthenticated(true);
        return { success: true };
      } else {
        setError(data.error || 'Login failed');
        return { success: false, error: data.error || 'Login failed' };
      }
    } catch (err) {
      setError('Connection error');
      return { success: false, error: 'Connection error' };
    }
  };

  const register = async (first_name, last_name, email, username, password) => {
    setError(null);
    try {
      const response = await fetch('/api/auth/register/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': getCookie('csrftoken') || '',
        },
        body: JSON.stringify({ first_name, last_name, email, username, password }),
      });
      const data = await response.json();
      if (response.ok && data.status === 'success') {
        setUser(data.user);
        setIsAuthenticated(true);
        return { success: true };
      } else {
        setError(data.error || 'Registration failed');
        return { success: false, error: data.error || 'Registration failed' };
      }
    } catch (err) {
      setError('Connection error');
      return { success: false, error: 'Connection error' };
    }
  };

  const logout = async () => {
    try {
      const response = await fetch('/api/auth/logout/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': getCookie('csrftoken') || '',
        },
      });
      if (response.ok) {
        setUser(null);
        setIsAuthenticated(false);
      }
    } catch (err) {
      console.error('Failed to sign out', err);
    }
  };

  const updateProfile = async (first_name, last_name, phone) => {
    setError(null);
    try {
      const response = await fetch('/api/auth/profile/update/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': getCookie('csrftoken') || '',
        },
        body: JSON.stringify({ first_name, last_name, phone }),
      });
      const data = await response.json();
      if (response.ok && data.status === 'success') {
        setUser(data.user);
        return { success: true };
      } else {
        setError(data.error || 'Failed to update profile');
        return { success: false, error: data.error || 'Failed to update profile' };
      }
    } catch (err) {
      setError('Connection error');
      return { success: false, error: 'Connection error' };
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, loading, error, login, register, logout, updateProfile, checkAuthStatus }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
