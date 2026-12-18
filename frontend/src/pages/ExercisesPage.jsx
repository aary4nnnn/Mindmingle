import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import SelfImprovementIcon from '@mui/icons-material/SelfImprovement';
import { getExercises } from '../api/exercises';
import ExerciseCard from '../components/ExerciseCard';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

const ExercisesPage = () => {
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchExercisesData = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getExercises();
      setExercises(data.exercises || []);
    } catch (err) {
      setError(
        err.response?.data?.error ||
          err.message ||
          'Failed to load mindfulness exercises. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExercisesData();
  }, []);

  return (
    <Box component="main" sx={{ py: { xs: 3, md: 5 }, width: '100%', overflowX: 'hidden' }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 4, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: { xs: 'flex-start', sm: 'center' }, justifyContent: 'space-between', gap: 2 }}>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
              <SelfImprovementIcon sx={{ color: 'primary.main', fontSize: 32 }} />
              <Typography variant="h3" component="h1" sx={{ fontWeight: 800 }}>
                Mindfulness Exercises
              </Typography>
            </Box>
            <Typography variant="body1" color="text.secondary">
              Evidence-based practices to calm the nervous system, release physical tension, and refocus your mind.
            </Typography>
          </Box>

          <Button
            variant="outlined"
            color="primary"
            startIcon={<RefreshIcon />}
            onClick={fetchExercisesData}
            disabled={loading}
            sx={{ flexShrink: 0 }}
          >
            Refresh
          </Button>
        </Box>

        <AlertMessage
          severity="error"
          message={error}
          onClose={() => setError('')}
        />

        {loading ? (
          <LoadingSpinner message="Loading mindfulness exercises..." minHeight="300px" />
        ) : exercises.length === 0 && !error ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary">
              No exercises currently available. Please check back later.
            </Typography>
          </Box>
        ) : (
          <Grid container spacing={3}>
            {exercises.map((exercise) => (
              <Grid item xs={12} sm={6} md={4} key={exercise.id}>
                <ExerciseCard exercise={exercise} />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default ExercisesPage;
