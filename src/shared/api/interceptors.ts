import axios from 'axios';
import { api } from './axios';

const API_URL = (import.meta as any).env.VITE_API_URL || 'http://localhost:8000/api';

export function setupInterceptors() {
  api.interceptors.request.use((config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;
      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
        const refresh = localStorage.getItem('refresh_token');
        if (refresh) {
          try {
            const response = await axios.post(`${API_URL}/token/refresh/`, { refresh });
            localStorage.setItem('access_token', response.data.access);
            originalRequest.headers.Authorization = `Bearer ${response.data.access}`;
            return api(originalRequest);
          } catch {
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            window.location.href = '/login';
          }
        }
      }
      return Promise.reject(error);
    }
  );
}

export default api;
