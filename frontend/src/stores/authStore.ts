import { create } from 'zustand';

type User = { id: number; nombre: string; email: string } | null;

interface AuthState {
  user: User;
  token: string | null;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
}

export const useAuth = create<AuthState>((set) => ({
  user: null,
  token: null,
  setAuth: (user: User, token: string) => set({ user, token }),
  logout: () => set({ user: null, token: null }),
}));
