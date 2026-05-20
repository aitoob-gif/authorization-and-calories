import { create } from 'zustand';
import type { IUser } from '../types';


interface AuthState {
  user: IUser | null;
  setUser: (user: IUser) => void;
  clearUser: () => void;
}

const getSavedUser = (): IUser | null => {
  const saved = localStorage.getItem('user');
  return saved ? JSON.parse(saved) : null;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: getSavedUser(),
  setUser: (user) => {
    localStorage.setItem('user', JSON.stringify(user));
    set({ user });
  },
  clearUser: () => {
    localStorage.removeItem('user');
    set({ user: null });
  },
}));