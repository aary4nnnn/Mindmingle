import React, { useState } from 'react';
import {
  Box,
  Button,
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
  CircularProgress,
} from '@mui/material';
import AlarmAddIcon from '@mui/icons-material/AlarmAdd';
import AlertMessage from './AlertMessage';

const EXERCISE_OPTIONS = [
  'Deep Breathing Exercise',
  'Guided Meditation',
  'Body Scan Meditation',
  'Progressive Muscle Relaxation',
  'Mindful Walking',
  'Loving-Kindness Meditation',
];

const FREQUENCY_OPTIONS = [
  { value: 'Daily', label: 'Daily' },
  { value: 'Weekdays', label: 'Weekdays (Mon-Fri)' },
  { value: 'Weekends', label: 'Weekends (Sat-Sun)' },
  { value: 'Weekly', label: 'Weekly' },
];

const ReminderForm = ({ onSubmit, loading = false, error = null, success = null, onClearStatus }) => {
  const [exercise, setExercise] = useState('');
  const [frequency, setFrequency] = useState('Daily');
  const [time, setTime] = useState('08:00');
  const [formErrors, setFormErrors] = useState({});

  const validate = () => {
    const errors = {};
    if (!exercise) {
      errors.exercise = 'Please select a mindfulness exercise';
    }
    if (!frequency) {
      errors.frequency = 'Please select a frequency';
    }
    if (!time) {
      errors.time = 'Please select a time';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onClearStatus) onClearStatus();

    if (!validate()) {
      return;
    }

    onSubmit({ exercise, frequency, time }, () => {
      // Reset form on success
      setExercise('');
      setFrequency('Daily');
      setTime('08:00');
      setFormErrors({});
    });
  };

  return (
    <Paper
      elevation={1}
      sx={{
        p: { xs: 2.5, sm: 3.5 },
        borderRadius: '12px',
        backgroundColor: '#FFFFFF',
      }}
    >
      <Typography
        variant="h5"
        component="h2"
        sx={{ fontWeight: 700, mb: 1, color: 'text.primary' }}
      >
        Set a Wellness Reminder
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
        Schedule consistent mindfulness breaks to build a sustainable daily wellness habit.
      </Typography>

      <AlertMessage
        severity="error"
        message={error}
        onClose={onClearStatus}
      />
      <AlertMessage
        severity="success"
        message={success}
        onClose={onClearStatus}
      />

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Grid container spacing={2.5}>
          <Grid item xs={12}>
            <FormControl fullWidth error={Boolean(formErrors.exercise)}>
              <InputLabel id="exercise-select-label">Select Exercise *</InputLabel>
              <Select
                labelId="exercise-select-label"
                id="exercise-select"
                value={exercise}
                label="Select Exercise *"
                onChange={(e) => {
                  setExercise(e.target.value);
                  if (formErrors.exercise) {
                    setFormErrors((prev) => ({ ...prev, exercise: '' }));
                  }
                }}
              >
                {EXERCISE_OPTIONS.map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </Select>
              {formErrors.exercise && (
                <FormHelperText>{formErrors.exercise}</FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={Boolean(formErrors.frequency)}>
              <InputLabel id="frequency-select-label">Frequency *</InputLabel>
              <Select
                labelId="frequency-select-label"
                id="frequency-select"
                value={frequency}
                label="Frequency *"
                onChange={(e) => {
                  setFrequency(e.target.value);
                  if (formErrors.frequency) {
                    setFormErrors((prev) => ({ ...prev, frequency: '' }));
                  }
                }}
              >
                {FREQUENCY_OPTIONS.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
              {formErrors.frequency && (
                <FormHelperText>{formErrors.frequency}</FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              id="reminder-time"
              label="Reminder Time *"
              type="time"
              value={time}
              onChange={(e) => {
                setTime(e.target.value);
                if (formErrors.time) {
                  setFormErrors((prev) => ({ ...prev, time: '' }));
                }
              }}
              error={Boolean(formErrors.time)}
              helperText={formErrors.time || 'Preferred time of day'}
              InputLabelProps={{
                shrink: true,
              }}
              inputProps={{
                step: 300, // 5 min
                'aria-label': 'Reminder Time',
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="large"
              disabled={loading}
              endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <AlarmAddIcon />}
              sx={{
                py: 1.2,
                px: 4,
                fontWeight: 600,
                width: { xs: '100%', sm: 'auto' },
              }}
            >
              {loading ? 'Scheduling...' : 'Set Reminder'}
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
};

export default ReminderForm;
