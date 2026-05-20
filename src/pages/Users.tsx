import { useEffect, useState } from 'react';
import {
  Container, List, ListItem, ListItemButton,
  ListItemText, Typography, CircularProgress, Box
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import firebaseApi from '../axiosApi';
import type { FirebaseUser } from '../types';


export default function Users() {
  const [users, setUsers] = useState<FirebaseUser[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    firebaseApi.get('/users.json').then((res) => {
      const data = res.data || {};
      const list: FirebaseUser[] = Object.keys(data).map((key) => data[key]);
      setUsers(list);
      setLoading(false);
    });
  }, []);

  if (loading) return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
      <CircularProgress color="success" />
    </Box>
  );

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h5" sx={{ fontWeight: 700 }} gutterBottom>Пользователи</Typography>
      <List>
        {users.map((u) => (
          <ListItem key={u.id} disablePadding>
            <ListItemButton onClick={() => navigate(`/stats/user/${u.id}`)}>
              <ListItemText primary={u.email} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Container>
  );
}