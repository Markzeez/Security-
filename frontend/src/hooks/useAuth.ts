import { useState, useEffect, useCallback } from 'react';
import { authApi } from '../api';

interface Admin {
  username: string;
  role: string;
}

interface UseAuthReturn {
  admin: Admin | null;
  token: string | null;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

export const useAuth = (): UseAuthReturn => {
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const logout = useCallback(() => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_data');
    setAdmin(null);
    setToken(null);
  }, []);

  // Restore session on mount
  useEffect(() => {
    const savedToken = localStorage.getItem('admin_token');
    const savedAdmin = localStorage.getItem('admin_data');

    if (savedToken && savedAdmin) {
      setToken(savedToken);
      setAdmin(JSON.parse(savedAdmin));

      authApi.verify().catch(() => logout());
    }
    setIsLoading(false);
  }, [logout]);

  const login = async (username: string, password: string) => {
    const { data } = await authApi.login(username, password);
    const { token: newToken, admin: adminData } = data.data;

    localStorage.setItem('admin_token', newToken);
    localStorage.setItem('admin_data', JSON.stringify(adminData));
    setToken(newToken);
    setAdmin(adminData);
  };

  return {
    admin,
    token,
    isLoading,
    login,
    logout,
    isAuthenticated: !!token && !!admin,
  };
};
