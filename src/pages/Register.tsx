import { useState } from 'react';
import { Box, Button, Container, TextField, Typography } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { emailSignUp } from '../firebase';
import { useAuthStore } from '../store/useAuthStore';
import firebaseApi from '../axiosApi';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { setUser } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const { user } = await emailSignUp(email, password);
      setUser({ email: user.email, id: user.uid });
      await firebaseApi.post('/users.json', { email: user.email, id: user.uid });
      navigate('/meals');
    } catch {
      setError('Ошибка регистрации. Попробуйте другой email.');
    }
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 8 }}>
        <Typography variant="h5" align="center" gutterBottom>Регистрация</Typography>
        <form onSubmit={handleSubmit}>
          <TextField fullWidth margin="normal" label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextField fullWidth margin="normal" label="Пароль" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          {error && <Typography color="error">{error}</Typography>}
          <Button fullWidth variant="contained" type="submit" sx={{ mt: 2, bgcolor: '#2e7d32' }}>Зарегистрироваться</Button>
          <Typography sx={{ mt: 2 }}>
            Уже есть аккаунт? <Link to="/login">Войти</Link>
          </Typography>
        </form>
      </Box>
    </Container>
  );
}