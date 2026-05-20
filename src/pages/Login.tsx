import { useState } from 'react';
import { Box, Button, Container, TextField, Typography } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { emailSignIn } from '../firebase';
import { useAuthStore } from '../store/useAuthStore';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { setUser } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const { user } = await emailSignIn(email, password);
      setUser({ email: user.email, id: user.uid });
      navigate('/meals');
    } catch {
      setError('Неверный email или пароль');
    }
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 8 }}>
        <Typography variant="h5" align="center" gutterBottom>Вход</Typography>
        <form onSubmit={handleSubmit}>
          <TextField fullWidth margin="normal" label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextField fullWidth margin="normal" label="Пароль" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          {error && <Typography color="error">{error}</Typography>}
          <Button fullWidth variant="contained" type="submit" sx={{ mt: 2, bgcolor: '#2e7d32' }}>Войти</Button>
          <Typography sx={{ mt: 2 }}>
            Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
          </Typography>
        </form>
      </Box>
    </Container>
  );
}