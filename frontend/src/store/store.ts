import { create } from 'zustand';
import { authApi } from '../api';

export interface Admin {
  username: string;
  role: string;
}

interface AuthState {
  admin: Admin | null;
  token: string | null;
  isLoading: boolean;
  sessionRestored: boolean;
  setLoading: (isLoading: boolean) => void;
  setAuth: (admin: Admin | null, token: string | null) => void;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  restoreSession: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  admin: null,
  token: null,
  isLoading: true,
  sessionRestored: false,

  setLoading: (isLoading) => set({ isLoading }),

  setAuth: (admin, token) => set({ admin, token }),

  login: async (username, password) => {
    const { data } = await authApi.login(username, password);
    const { token: newToken, admin: adminData } = data.data;

    localStorage.setItem('admin_token', newToken);
    localStorage.setItem('admin_data', JSON.stringify(adminData));
    set({ token: newToken, admin: adminData });
  },

  logout: () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_data');
    set({ admin: null, token: null });
  },

  restoreSession: () => {
    const savedToken = localStorage.getItem('admin_token');
    const savedAdmin = localStorage.getItem('admin_data');

    if (savedToken && savedAdmin) {
      set({ token: savedToken, admin: JSON.parse(savedAdmin) });
      authApi.verify().catch(() => {
        localStorage.removeItem('admin_token');
        localStorage.removeItem('admin_data');
        set({ admin: null, token: null });
      });
    }

    set({ isLoading: false, sessionRestored: true });
  },
}));
