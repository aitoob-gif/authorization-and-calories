import { Navigate, Route, Routes } from 'react-router-dom';
import { CssBaseline } from '@mui/material';
import { useAuthStore } from './store/useAuthStore';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import MealsList from './pages/MealsList';
import MealDetail from './pages/MealDetail';
import MealForm from './pages/MealForm';
import Journal from './pages/Journal';
import Stats from './pages/Stats';
import Users from './pages/Users';
import UserStats from './pages/UserStats';
import type { ReactNode } from 'react';

const PrivateRoute = ({ element }: { element: ReactNode }) => {
  const { user } = useAuthStore();
  return user ? element : <Navigate to="/login" />;
};

const PublicRoute = ({ element }: { element: ReactNode }) => {
  const { user } = useAuthStore();
  return !user ? element : <Navigate to="/meals" />;
};

export default function App() {
  return (
    <>
      <CssBaseline />
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/meals" />} />
        <Route path="/login" element={<PublicRoute element={<Login />} />} />
        <Route path="/register" element={<PublicRoute element={<Register />} />} />
        <Route path="/meals" element={<PrivateRoute element={<MealsList />} />} />
        <Route path="/meals/:id" element={<PrivateRoute element={<MealDetail />} />} />
        <Route path="/journal" element={<PrivateRoute element={<Journal />} />} />
        <Route path="/journal/add" element={<PrivateRoute element={<MealForm />} />} />
        <Route path="/journal/edit/:id" element={<PrivateRoute element={<MealForm />} />} />
        <Route path="/stats" element={<PrivateRoute element={<Stats />} />} />
        <Route path="/stats/user/:userId" element={<PrivateRoute element={<UserStats />} />} />
        <Route path="/users" element={<PrivateRoute element={<Users />} />} />
        <Route path="*" element={<Navigate to="/meals" />} />
      </Routes>
    </>
  );
}