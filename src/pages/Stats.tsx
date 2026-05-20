import { useEffect, useState } from 'react';
import { Box, Container, TextField, Typography } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import dayjs from 'dayjs';
import { useMealsStore } from '../store/useMealsStore';

export default function Stats() {
  const { entries, fetchEntries } = useMealsStore();
  const [from, setFrom] = useState(dayjs().subtract(6, 'day').format('YYYY-MM-DD'));
  const [to, setTo] = useState(dayjs().format('YYYY-MM-DD'));

  useEffect(() => { fetchEntries(); }, []);

  const filtered = entries.filter((e) => e.date >= from && e.date <= to);

  const byDate: Record<string, { Breakfast: number; Lunch: number; Dinner: number }> = {};
  filtered.forEach((e) => {
    if (!byDate[e.date]) byDate[e.date] = { Breakfast: 0, Lunch: 0, Dinner: 0 };
    byDate[e.date][e.mealType] += e.calories;
  });

  const chartData = Object.entries(byDate)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, vals]) => ({
      date: dayjs(date).format('DD.MM'),
      ...vals,
    }));

  return (
    <Container sx={{ mt: 4, pb: 4 }}>
      <Typography variant="h5" sx={{ fontWeight: 700 }} gutterBottom>Статистика</Typography>
      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <TextField
          label="С"
          type="date"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          slotProps={{ inputLabel: { shrink: true } }}
        />
        <TextField
          label="По"
          type="date"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          slotProps={{ inputLabel: { shrink: true } }}

        />
      </Box>
      {chartData.length === 0 ? (
        <Typography color="text.secondary">Нет данных за выбранный период</Typography>
      ) : (
        <ResponsiveContainer width="100%" height={340}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Breakfast" fill="#66bb6a" name="Завтрак" />
            <Bar dataKey="Lunch" fill="#ffa726" name="Обед" />
            <Bar dataKey="Dinner" fill="#42a5f5" name="Ужин" />
          </BarChart>
        </ResponsiveContainer>
      )}
    </Container>
  );
}