import { useEffect } from 'react';
import { useAuthStore } from '../store/store';
import { type ApiResponse } from '../api';

interface UseAuthReturn {
  admin: { username: string; role: string } | null;
  token: string | null;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

export const useAuth = (): UseAuthReturn => {
  const admin = useAuthStore((state) => state.admin);
  const token = useAuthStore((state) => state.token);
  const isLoading = useAuthStore((state) => state.isLoading);
  const login = useAuthStore((state) => state.login);
  const logout = useAuthStore((state) => state.logout);
  const sessionRestored = useAuthStore((state) => state.sessionRestored);
  const restoreSession = useAuthStore((state) => state.restoreSession);

  useEffect(() => {
    if (!sessionRestored) {
      restoreSession();
    }
  }, [restoreSession, sessionRestored]);

  return {
    admin,
    token,
    isLoading,
    login,
    logout,
    isAuthenticated: !!token && !!admin,
  };
};
