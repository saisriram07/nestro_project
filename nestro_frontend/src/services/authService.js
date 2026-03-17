// src/services/authService.js
import api from './api';

export const authService = {
  login: async (email, password) => {
    const response = await api.post('login/', { email, password });
    if (response.data.tokens) {
      localStorage.setItem('access', response.data.tokens.access);
      localStorage.setItem('refresh', response.data.tokens.refresh);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  register: async (userData) => {
    const response = await api.post('register/', userData);
    if (response.data.tokens) {
      localStorage.setItem('access', response.data.tokens.access);
      localStorage.setItem('refresh', response.data.tokens.refresh);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  logout: async () => {
    const refreshToken = localStorage.getItem('refresh');
    if (refreshToken) {
      try {
        await api.post('logout/', { refresh: refreshToken });
      } catch (error) {
        console.error('Logout error on backend:', error);
      }
    }
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('access');
  }
};
