import { create } from 'zustand';

import firebaseApi from '../axiosApi';
import { useAuthStore } from './useAuthStore';
import type { MealEntry } from '../types';

interface MealsState {
  entries: MealEntry[];
  loading: boolean;
  fetchEntries: () => Promise<void>;
  addEntry: (entry: Omit<MealEntry, 'id'>) => Promise<void>;
  updateEntry: (id: string, entry: Omit<MealEntry, 'id'>) => Promise<void>;
  deleteEntry: (id: string) => Promise<void>;
}

export const useMealsStore = create<MealsState>((set) => ({
  entries: [],
  loading: false,

  fetchEntries: async () => {
    const { user } = useAuthStore.getState();
    if (!user) return;
    set({ loading: true });
    try {
      const res = await firebaseApi.get('/meals.json', {
        params: {
          orderBy: '"userId"',
          equalTo: `"${user.id}"`,
        },
      });
      const data = res.data || {};
      const entries: MealEntry[] = Object.keys(data).map((key) => ({
        id: key,
        ...data[key],
      }));
      set({ entries });
    } catch (e) {
      console.error(e);
    } finally {
      set({ loading: false });
    }
  },

  addEntry: async (entry) => {
    await firebaseApi.post('/meals.json', entry);
    await useMealsStore.getState().fetchEntries();
  },

  updateEntry: async (id, entry) => {
    await firebaseApi.put(`/meals/${id}.json`, entry);
    await useMealsStore.getState().fetchEntries();
  },

  deleteEntry: async (id) => {
    await firebaseApi.delete(`/meals/${id}.json`);
    await useMealsStore.getState().fetchEntries();
  },
}));