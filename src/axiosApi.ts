import axios from 'axios';
import { auth } from './firebase';

export const mealDbApi = axios.create({
  baseURL: 'https://www.themealdb.com/api/json/v1/1',
});

const firebaseApi = axios.create({
  baseURL: import.meta.env.VITE_DB_URL,
});

firebaseApi.interceptors.request.use(async (config) => {
  if (config.url?.startsWith('/') && auth.currentUser) {
    try {
      const token = await auth.currentUser.getIdToken();
      config.params = { ...config.params, auth: token };
    } catch (error) {
      console.error('Token refresh failed:', error);
      throw error;
    }
  }
  return config;
});

export default firebaseApi;