import { useEffect, useState } from 'react';
import {
  Box, Button, Container, FormControl, InputLabel,
  MenuItem, Select, TextField,
  Typography,
} from '@mui/material';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import dayjs from 'dayjs';
import { mealDbApi } from '../axiosApi';
import { useMealsStore } from '../store/useMealsStore';
import { useAuthStore } from '../store/useAuthStore';
import type { ApiMeal, MealEntry } from '../types';


const MEAL_TYPES = ['Breakfast', 'Lunch', 'Dinner'] as const;

export default function MealForm() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { entries, addEntry, updateEntry } = useMealsStore();

  const [meals, setMeals] = useState<ApiMeal[]>([]);
  const [mealType, setMealType] = useState<MealEntry['mealType']>('Breakfast');
  const [mealId, setMealId] = useState('');
  const [calories, setCalories] = useState('');
  const [date, setDate] = useState(dayjs().format('YYYY-MM-DD'));
  const [dateError, setDateError] = useState('');

  useEffect(() => {
    mealDbApi.get('/search.php?s=').then((res) => {
      setMeals(res.data.meals || []);
    });
  }, []);

  useEffect(() => {
    const presetId = searchParams.get('mealId');
    if (presetId) setMealId(presetId);
  }, [searchParams]);

  useEffect(() => {
    if (id) {
      const entry = entries.find((e) => e.id === id);
      if (entry) {
        setMealType(entry.mealType);
        setMealId(entry.mealId);
        setCalories(String(entry.calories));
        setDate(entry.date);
      }
    }
  }, [id, entries]);

  const validateDate = (val: string) => {
    const today = dayjs().format('YYYY-MM-DD');
    if (val > today) {
      setDateError('Нельзя указывать будущую дату');
      return false;
    }
    setDateError('');
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!validateDate(date)) return;

    const selectedMeal = meals.find((m) => m.idMeal === mealId);
    const entry: Omit<MealEntry, 'id'> = {
      userId: user.id,
      mealType,
      mealId,
      mealName: selectedMeal?.strMeal || '',
      calories: Number(calories),
      date,
    };

    if (id) {
      await updateEntry(id, entry);
    } else {
      await addEntry(entry);
    }
    navigate('/journal');
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>
        {id ? 'Редактировать запись' : 'Добавить приём пищи'}
      </Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <FormControl fullWidth required>
          <InputLabel>Тип приёма</InputLabel>
          <Select value={mealType} label="Тип приёма" onChange={(e) => setMealType(e.target.value as MealEntry['mealType'])}>
            {MEAL_TYPES.map((t) => <MenuItem key={t} value={t}>{t}</MenuItem>)}
          </Select>
        </FormControl>

        <FormControl fullWidth required>
          <InputLabel>Блюдо</InputLabel>
          <Select value={mealId} label="Блюдо" onChange={(e) => setMealId(e.target.value)}>
            {meals.map((m) => <MenuItem key={m.idMeal} value={m.idMeal}>{m.strMeal}</MenuItem>)}
          </Select>
        </FormControl>

        <TextField
          fullWidth
          label="Калории"
          type="number"
          required
          value={calories}
          onChange={(e) => setCalories(e.target.value)}
          slotProps={{ htmlInput: { min: 1 } }}
        />

        <TextField
          fullWidth
          label="Дата"
          type="date"
          required
          value={date}
          onChange={(e) => { setDate(e.target.value); validateDate(e.target.value); }}
          slotProps={{
          htmlInput: { max: dayjs().format('YYYY-MM-DD') },
          inputLabel: { shrink: true },
          }}
          error={Boolean(dateError)}
          helperText={dateError}
        />

        <Button type="submit" variant="contained" sx={{ bgcolor: '#2e7d32' }}>
          {id ? 'Сохранить' : 'Добавить'}
        </Button>
      </Box>
    </Container>
  );
}