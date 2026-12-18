import { useState, useEffect } from 'react';
import { isAuthenticated, getUser, clearTokens, setUser } from '../auth';

export function useAuth() {
  const [user, setUserState] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const u = getUser();
    setUserState(u);
    setLoading(false);
  }, []);

  const login = (access: string, refresh: string, userData: any) => {
    localStorage.setItem('access_token', access);
    localStorage.setItem('refresh_token', refresh);
    setUser(userData);
    setUserState(userData);
  };

  const logout = () => {
    clearTokens();
    setUserState(null);
    window.location.href = '/login';
  };

  return { user, loading, isAuthenticated: isAuthenticated(), login, logout };
}
