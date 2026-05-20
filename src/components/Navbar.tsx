import { useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import AccountCircle from '@mui/icons-material/AccountCircle';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { userSignOut } from '../firebase';

export default function Navbar() {
  const [anchor, setAnchor] = useState<null | HTMLElement>(null);
  const { user, clearUser } = useAuthStore();
  const navigate = useNavigate();

  const handleOpen = (e: React.MouseEvent<HTMLElement>) => setAnchor(e.currentTarget);
  const handleClose = (route?: string) => {
    setAnchor(null);
    if (route) navigate(route);
  };

  const handleLogout = async () => {
    await userSignOut();
    clearUser();
    navigate('/login');
  };

  return (
    <AppBar position="static" sx={{ bgcolor: '#2e7d32' }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
          CalTracker
        </Typography>
        {user ? (
          <>
            <IconButton color="inherit" onClick={handleOpen}>
              <AccountCircle />
            </IconButton>
            <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => handleClose()}>
              <MenuItem onClick={() => handleClose('/meals')}>Блюда</MenuItem>
              <MenuItem onClick={() => handleClose('/journal')}>Журнал</MenuItem>
              <MenuItem onClick={() => handleClose('/stats')}>Статистика</MenuItem>
              <MenuItem onClick={() => handleClose('/users')}>Пользователи</MenuItem>
              <MenuItem onClick={handleLogout}>Выйти</MenuItem>
            </Menu>
          </>
        ) : (
          <div style={{ display: 'flex', gap: 16 }}>
            <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Войти</Link>
            <Link to="/register" style={{ color: 'white', textDecoration: 'none' }}>Регистрация</Link>
          </div>
        )}
      </Toolbar>
    </AppBar>
  );
}