import { useEffect, useState } from 'react';
import {
  Box, Button, Card, CardContent, CircularProgress,
  Container, Grid, Typography
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import { useMealsStore } from '../store/useMealsStore';
import DeleteModal from '../components/DeleteModal';

export default function Journal() {
  const { entries, loading, fetchEntries, deleteEntry } = useMealsStore();
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const navigate = useNavigate();
  const today = dayjs().format('YYYY-MM-DD');

  useEffect(() => {
    fetchEntries();
  }, []);

  const todayCalories = entries
    .filter((e) => e.date === today)
    .reduce((sum, e) => sum + e.calories, 0);

  const handleDelete = async () => {
    if (deleteId) {
      await deleteEntry(deleteId);
      setDeleteId(null);
    }
  };

  if (loading) return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
      <CircularProgress color="success" />
    </Box>
  );

  return (
    <Container sx={{ mt: 4, pb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Сегодня: {todayCalories} ккал
        </Typography>
        <Button variant="contained" sx={{ bgcolor: '#2e7d32' }} onClick={() => navigate('/journal/add')}>
          + Добавить
        </Button>
      </Box>

      {entries.length === 0 && (
        <Typography color="text.secondary">Нет записей</Typography>
      )}

      <Grid container spacing={2}>
        {entries.map((entry) => (
          <Grid size={{ xs: 12, sm: 6 }} key={entry.id}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="subtitle2" color="text.secondary">{entry.mealType}</Typography>
                <Typography variant="h6">{entry.mealName}</Typography>
                <Typography variant="body2">{entry.calories} ккал</Typography>
                <Typography variant="body2" color="text.secondary">
                  {dayjs(entry.date).format('DD.MM.YYYY')}
                </Typography>
                <Box sx={{ mt: 1, display: 'flex', gap: 1 }}>
                  <Button size="small" variant="outlined" color="warning" onClick={() => navigate(`/journal/edit/${entry.id}`)}>
                    Изменить
                  </Button>
                  <Button size="small" variant="outlined" color="error" onClick={() => setDeleteId(entry.id!)}>
                    Удалить
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <DeleteModal
        open={Boolean(deleteId)}
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </Container>
  );
}