import { useEffect, useState } from 'react';
import {
  Box, Card, CardContent, CardMedia, CardActionArea,
  Container, Grid, MenuItem, Select, TextField,
  Typography, CircularProgress, InputLabel, FormControl
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { mealDbApi } from '../axiosApi';
import type { ApiCategory, ApiMeal } from '../types';


export default function MealsList() {
  const [meals, setMeals] = useState<ApiMeal[]>([]);
  const [categories, setCategories] = useState<ApiCategory[]>([]);
  const [category, setCategory] = useState('Beef');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    mealDbApi.get('/categories.php').then((res) => {
      setCategories(res.data.categories || []);
    });
  }, []);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const endpoint = search.trim()
        ? `/search.php?s=${search}`
        : `/filter.php?c=${category}`;
      mealDbApi.get(endpoint).then((res) => {
        setMeals(res.data.meals || []);
        setLoading(false);
      });
    }, 400);
    return () => clearTimeout(timer);
  }, [search, category]);

  return (
    <Container sx={{ mt: 4, pb: 4 }}>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>Каталог блюд</Typography>
      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <TextField
          label="Поиск блюда"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ minWidth: 220 }}
        />
        <FormControl sx={{ minWidth: 180 }}>
          <InputLabel>Категория</InputLabel>
          <Select value={category} label="Категория" onChange={(e) => { setCategory(e.target.value); setSearch(''); }}>
            {categories.map((c) => (
              <MenuItem key={c.idCategory} value={c.strCategory}>{c.strCategory}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
          <CircularProgress color="success" />
        </Box>
      ) : (
        <Grid container spacing={2}>
          {meals.map((meal) => (
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={meal.idMeal}>
              <Card sx={{ height: '100%' }}>
                <CardActionArea onClick={() => navigate(`/meals/${meal.idMeal}`)}>
                  <CardMedia component="img" height="160" image={meal.strMealThumb} alt={meal.strMeal} />
                  <CardContent>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>{meal.strMeal}</Typography>
                    {meal.strCategory && (
                      <Typography variant="body2" color="text.secondary">{meal.strCategory}</Typography>
                    )}
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
          {meals.length === 0 && (
            <Grid size={{ xs: 12 }}>
              <Typography color="text.secondary">Ничего не найдено</Typography>
            </Grid>
          )}
        </Grid>
      )}
    </Container>
  );
}