import React, { useState } from 'react';
import {
  Box,
  Button,
  Grid,
  Paper,
  TextField,
  Typography,
  CircularProgress,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import AlertMessage from './AlertMessage';

const MOODS = [
  { label: 'Happy', emoji: '😊', color: '#FFF9C4', border: '#FBC02D' },
  { label: 'Calm', emoji: '😌', color: '#E0F2F1', border: '#4DB6AC' },
  { label: 'Excited', emoji: '🤩', color: '#F8BBD0', border: '#EC407A' },
  { label: 'Neutral', emoji: '😐', color: '#ECEFF1', border: '#90A4AE' },
  { label: 'Anxious', emoji: '😰', color: '#FFF3E0', border: '#FFA726' },
  { label: 'Sad', emoji: '😢', color: '#E1F5FE', border: '#29B6F6' },
  { label: 'Stressed', emoji: '😫', color: '#FBE9E7', border: '#FF7043' },
  { label: 'Angry', emoji: '😠', color: '#FFEBEE', border: '#EF5350' },
];

const MoodSelector = ({ onSubmit, loading = false, error = null, success = null, onClearStatus }) => {
  const [selectedMood, setSelectedMood] = useState('');
  const [notes, setNotes] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    setValidationError('');
    if (onClearStatus) onClearStatus();
  };

  const handleNotesChange = (e) => {
    if (e.target.value.length <= 500) {
      setNotes(e.target.value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedMood) {
      setValidationError('Please select how you are feeling today.');
      return;
    }
    setValidationError('');
    onSubmit({ mood: selectedMood, notes: notes.trim() }, () => {
      // Success callback to reset form
      setSelectedMood('');
      setNotes('');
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
        How are you feeling right now?
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
        Select a mood that best reflects your current emotional state.
      </Typography>

      <AlertMessage
        severity="error"
        message={validationError || error}
        onClose={validationError ? () => setValidationError('') : onClearStatus}
      />
      <AlertMessage
        severity="success"
        message={success}
        onClose={onClearStatus}
      />

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Grid container spacing={1.5} sx={{ mb: 3 }}>
          {MOODS.map((item) => {
            const isSelected = selectedMood === item.label;
            return (
              <Grid item xs={6} sm={3} key={item.label}>
                <Button
                  fullWidth
                  type="button"
                  onClick={() => handleMoodSelect(item.label)}
                  aria-pressed={isSelected}
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    p: 1.5,
                    minHeight: 80,
                    borderRadius: '12px',
                    border: '2px solid',
                    borderColor: isSelected ? 'primary.main' : 'rgba(0, 0, 0, 0.08)',
                    backgroundColor: isSelected
                      ? 'rgba(77, 182, 172, 0.18)'
                      : item.color,
                    color: 'text.primary',
                    transform: isSelected ? 'scale(1.03)' : 'scale(1)',
                    transition: 'all 0.2s ease',
                    boxShadow: isSelected
                      ? '0 4px 12px rgba(77, 182, 172, 0.35)'
                      : 'none',
                    '&:hover': {
                      backgroundColor: isSelected
                        ? 'rgba(77, 182, 172, 0.25)'
                        : 'rgba(0,0,0,0.04)',
                      borderColor: 'primary.main',
                    },
                  }}
                >
                  <Typography
                    component="span"
                    sx={{ fontSize: '1.8rem', lineHeight: 1, mb: 0.5 }}
                    role="img"
                    aria-label={item.label}
                  >
                    {item.emoji}
                  </Typography>
                  <Typography
                    variant="body2"
                    component="span"
                    sx={{
                      fontWeight: isSelected ? 700 : 500,
                      fontSize: '0.9rem',
                    }}
                  >
                    {item.label}
                  </Typography>
                </Button>
              </Grid>
            );
          })}
        </Grid>

        <Box sx={{ mb: 2.5 }}>
          <TextField
            fullWidth
            multiline
            rows={3}
            id="mood-notes"
            label="Notes or Reflections (Optional)"
            placeholder="What prompted this feeling? Anything you want to remember..."
            value={notes}
            onChange={handleNotesChange}
            helperText={`${notes.length}/500 characters`}
            inputProps={{
              maxLength: 500,
              'aria-label': 'Notes or Reflections',
            }}
          />
        </Box>

        <Button
          type="submit"
          variant="contained"
          color="primary"
          size="large"
          disabled={loading}
          endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
          sx={{
            py: 1.2,
            px: 4,
            fontWeight: 600,
            width: { xs: '100%', sm: 'auto' },
          }}
        >
          {loading ? 'Recording Mood...' : 'Record Mood'}
        </Button>
      </Box>
    </Paper>
  );
};

export default MoodSelector;
