import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Button, CircularProgress, Container, Chip, Typography, } from '@mui/material';
import { mealDbApi } from '../axiosApi';
import type { ApiMeal } from '../types';


export default function MealDetail() {
  const { id } = useParams<{ id: string }>();
  const [meal, setMeal] = useState<ApiMeal | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    mealDbApi.get(`/lookup.php?i=${id}`).then((res) => {
      setMeal(res.data.meals?.[0] || null);
    });
  }, [id]);

  if (!meal) return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
      <CircularProgress color="success" />
    </Box>
  );

  return (
    <Container maxWidth="md" sx={{ mt: 4, pb: 4 }}>
      <Typography variant="h4" sx={{ fontWeight: 700 }} gutterBottom>{meal.strMeal}</Typography>
      <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
        <Chip label={meal.strCategory} color="success" />
        <Chip label={meal.strArea} variant="outlined" />
      </Box>
      <Box
        component="img"
        src={meal.strMealThumb}
        alt={meal.strMeal}
        sx={{ width: '100%', maxHeight: 360, objectFit: 'cover', borderRadius: 2, mb: 2 }}
      />
      <Typography variant="h6" gutterBottom>Инструкция по приготовлению</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'pre-line', mb: 3 }}>
        {meal.strInstructions}
      </Typography>
      <Button
        variant="contained"
        sx={{ bgcolor: '#2e7d32' }}
        onClick={() => navigate(`/journal/add?mealId=${meal.idMeal}&mealName=${encodeURIComponent(meal.strMeal)}`)}
      >
        Добавить в подсчёт
      </Button>
    </Container>
  );
}