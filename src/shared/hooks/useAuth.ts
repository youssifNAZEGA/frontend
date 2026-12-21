import { useState, useEffect, useCallback } from 'react';
import { authService } from '@/shared/services/auth';
import { useAuthStore } from '@/shared/store/authStore';
import { clearTokens, setTokens, setUser, getUser, isAuthenticated } from '@/shared/auth';

export function useAuth() {
  const { setAuth, clearAuth, accessToken, user } = useAuthStore();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = localStorage.getItem('access_token');
        if (token && isAuthenticated()) {
          const storedUser = getUser();
          if (storedUser) {
            setAuth(
              localStorage.getItem('refresh_token') || '',
              token,
              storedUser
            );
          }
        }
      } catch {
        clearTokens();
        clearAuth();
      } finally {
        setLoading(false);
      }
    };
    initAuth();
  }, [setAuth, clearAuth]);

  const login = useCallback(
    async (email: string, password: string) => {
      setLoading(true);
      setError(null);
      try {
        const response = await authService.login({ email, password });
        const { access, refresh, user } = response.data;
        setTokens(access, refresh);
        setUser(user);
        setAuth(refresh, access, user);
        return user;
      } catch (err: any) {
        const message =
          err.response?.data?.detail ||
          err.response?.data?.message ||
          'Identifiant ou mot de passe incorrect.';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [setAuth]
  );

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } catch {
      // Ignorer les erreurs de déconnexion serveur
    }
    clearTokens();
    clearAuth();
    window.location.href = '/login';
  }, [clearAuth]);

  const isStaff = user?.roles?.includes('ADMIN') || user?.is_staff || false;
  const isSuperuser = user?.is_superuser || false;
  const hasPermission = (permission: string) =>
    user?.permissions?.includes(permission) || isSuperuser;

  return {
    user,
    accessToken,
    loading,
    error,
    isAuthenticated: !!accessToken,
    isStaff,
    isSuperuser,
    hasPermission,
    login,
    logout,
  };
}
