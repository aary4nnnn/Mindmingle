import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Chip,
  Divider,
  Stack,
  Card,
  CardContent,
} from '@mui/material';
import MoodIcon from '@mui/icons-material/Mood';
import TimelineIcon from '@mui/icons-material/Timeline';
import HistoryIcon from '@mui/icons-material/History';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { recordMood, getMoodHistory } from '../api/mood';
import MoodSelector from '../components/MoodSelector';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

const MOOD_EMOJIS = {
  Happy: '😊',
  Sad: '😢',
  Anxious: '😰',
  Calm: '😌',
  Angry: '😠',
  Neutral: '😐',
  Excited: '🤩',
  Stressed: '😫',
};

// Numeric scale for graphing mood progression
const MOOD_SCORES = {
  Excited: 5,
  Happy: 4,
  Calm: 3.5,
  Neutral: 2.5,
  Anxious: 1.8,
  Stressed: 1.5,
  Sad: 1,
  Angry: 0.8,
};

const SCORE_LABELS = {
  5: 'Excited',
  4: 'Happy',
  3.5: 'Calm',
  2.5: 'Neutral',
  1.8: 'Anxious',
  1.5: 'Stressed',
  1: 'Sad',
  0.8: 'Angry',
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <Paper
        elevation={3}
        sx={{
          p: 1.5,
          backgroundColor: '#FFFFFF',
          borderRadius: '8px',
          border: '1px solid rgba(0,0,0,0.1)',
        }}
      >
        <Typography variant="subtitle2" sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1 }}>
          <span>{MOOD_EMOJIS[data.mood] || '✨'}</span>
          <span>{data.mood}</span>
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
          {data.fullDate}
        </Typography>
        {data.notes && (
          <Typography variant="body2" sx={{ mt: 0.5, fontStyle: 'italic', fontSize: '0.8rem' }}>
            "{data.notes}"
          </Typography>
        )}
      </Paper>
    );
  }
  return null;
};

const MoodPage = () => {
  const [entries, setEntries] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [recording, setRecording] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState('');
  const [historyError, setHistoryError] = useState('');

  const fetchHistory = async () => {
    setLoadingHistory(true);
    setHistoryError('');
    try {
      const data = await getMoodHistory();
      setEntries(data.entries || []);
    } catch (err) {
      setHistoryError(
        err.response?.data?.error ||
          err.message ||
          'Failed to load mood history.'
      );
    } finally {
      setLoadingHistory(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleRecordMood = async ({ mood, notes }, resetCallback) => {
    setRecording(true);
    setSubmitError('');
    setSubmitSuccess('');
    try {
      const result = await recordMood({ mood, notes });
      setSubmitSuccess(result.message || 'Mood recorded successfully!');
      if (resetCallback) resetCallback();
      // Refresh mood history list and graph
      await fetchHistory();
    } catch (err) {
      const resError =
        err.response?.data?.error ||
        err.message ||
        'Failed to record mood. Please try again.';
      setSubmitError(resError);
    } finally {
      setRecording(false);
    }
  };

  // Prepare chronological chart data (oldest to newest)
  const chartData = [...entries]
    .reverse()
    .map((item) => {
      const dateObj = new Date(item.date);
      const displayDate = dateObj.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
      });
      const displayTime = dateObj.toLocaleTimeString(undefined, {
        hour: '2-digit',
        minute: '2-digit',
      });

      return {
        id: item.id,
        date: displayDate,
        fullDate: `${displayDate} at ${displayTime}`,
        mood: item.mood,
        notes: item.notes,
        score: MOOD_SCORES[item.mood] || 2.5,
      };
    });

  return (
    <Box component="main" sx={{ py: { xs: 3, md: 5 }, width: '100%', overflowX: 'hidden' }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
            <MoodIcon sx={{ color: 'primary.main', fontSize: 32 }} />
            <Typography variant="h3" component="h1" sx={{ fontWeight: 800 }}>
              Mood Tracker
            </Typography>
          </Box>
          <Typography variant="body1" color="text.secondary">
            Acknowledge your emotional weather without judgement. Track reflections and discover wellness trends.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {/* Section 1: Record Mood */}
          <Grid item xs={12} lg={5}>
            <MoodSelector
              onSubmit={handleRecordMood}
              loading={recording}
              error={submitError}
              success={submitSuccess}
              onClearStatus={() => {
                setSubmitError('');
                setSubmitSuccess('');
              }}
            />
          </Grid>

          {/* Section 2: Mood History & Chart */}
          <Grid item xs={12} lg={7}>
            <Paper
              elevation={1}
              sx={{
                p: { xs: 2.5, sm: 3.5 },
                borderRadius: '12px',
                backgroundColor: '#FFFFFF',
                height: '100%',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <TimelineIcon sx={{ color: 'primary.main', mr: 1.5 }} />
                <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
                  Mood Trends Over Time
                </Typography>
              </Box>

              <AlertMessage
                severity="error"
                message={historyError}
                onClose={() => setHistoryError('')}
              />

              {loadingHistory ? (
                <LoadingSpinner message="Loading mood history..." minHeight="250px" />
              ) : entries.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 6 }}>
                  <MoodIcon sx={{ fontSize: 56, color: 'text.secondary', opacity: 0.4, mb: 1.5 }} />
                  <Typography variant="h6" color="text.secondary" gutterBottom>
                    No mood entries logged yet.
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Pick a mood on the left to start viewing your emotional timeline.
                  </Typography>
                </Box>
              ) : (
                <>
                  {/* Chart Container (horizontally scrollable on small screens if needed) */}
                  <Box className="chart-scroll-container" sx={{ width: '100%', minHeight: 260, mb: 4, pt: 1 }}>
                    <Box sx={{ minWidth: { xs: 320, sm: '100%' }, height: 260 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                          <XAxis
                            dataKey="date"
                            tick={{ fontSize: 12, fill: '#757575' }}
                            stroke="#bdbdbd"
                          />
                          <YAxis
                            domain={[0.5, 5.5]}
                            ticks={[1, 2, 3, 4, 5]}
                            tickFormatter={(val) => {
                              if (val === 5) return 'Excited';
                              if (val === 4) return 'Happy';
                              if (val === 3) return 'Calm';
                              if (val === 2) return 'Neutral';
                              if (val === 1) return 'Low';
                              return '';
                            }}
                            tick={{ fontSize: 11, fill: '#757575' }}
                            stroke="#bdbdbd"
                          />
                          <Tooltip content={<CustomTooltip />} />
                          <Line
                            type="monotone"
                            dataKey="score"
                            stroke="#4DB6AC"
                            strokeWidth={3}
                            dot={{ fill: '#00867d', r: 5 }}
                            activeDot={{ r: 7, fill: '#CE93D8' }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </Box>
                  </Box>

                  <Divider sx={{ mb: 3 }} />

                  {/* List of recent mood entries */}
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <HistoryIcon sx={{ color: 'text.secondary', mr: 1, fontSize: 20 }} />
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                      Logged Reflections ({entries.length})
                    </Typography>
                  </Box>

                  <Stack spacing={1.5} sx={{ maxHeight: 380, overflowY: 'auto', pr: 0.5 }}>
                    {entries.map((entry) => {
                      const dateObj = new Date(entry.date);
                      const formattedDate = dateObj.toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      });

                      return (
                        <Card
                          key={entry.id}
                          variant="outlined"
                          sx={{
                            p: 1.5,
                            borderRadius: '10px',
                            backgroundColor: 'background.default',
                            borderColor: 'rgba(0, 0, 0, 0.08)',
                          }}
                        >
                          <Box
                            sx={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              justifyContent: 'space-between',
                              gap: 1.5,
                            }}
                          >
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                              <Typography
                                sx={{ fontSize: '1.75rem', lineHeight: 1 }}
                                role="img"
                                aria-label={entry.mood}
                              >
                                {MOOD_EMOJIS[entry.mood] || '✨'}
                              </Typography>
                              <Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                                  <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                                    {entry.mood}
                                  </Typography>
                                  <Typography variant="caption" color="text.secondary">
                                    • {formattedDate}
                                  </Typography>
                                </Box>
                                {entry.notes && (
                                  <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{ mt: 0.5, lineHeight: 1.5 }}
                                  >
                                    "{entry.notes}"
                                  </Typography>
                                )}
                              </Box>
                            </Box>
                            <Chip
                              label={entry.mood}
                              size="small"
                              sx={{
                                fontWeight: 600,
                                fontSize: '0.75rem',
                              }}
                            />
                          </Box>
                        </Card>
                      );
                    })}
                  </Stack>
                </>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default MoodPage;
