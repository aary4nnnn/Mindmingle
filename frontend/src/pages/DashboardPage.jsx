import React, { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Typography,
  Chip,
  Divider,
  Paper,
  Stack,
  Skeleton,
} from '@mui/material';
import MoodIcon from '@mui/icons-material/Mood';
import SelfImprovementIcon from '@mui/icons-material/SelfImprovement';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import AlarmIcon from '@mui/icons-material/Alarm';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { useAuth } from '../context/AuthContext';
import { getMoodHistory } from '../api/mood';
import { getReminders } from '../api/reminders';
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

const DAILY_TIPS = [
  "Breathe gently. You don't have to control your thoughts; you just have to stop letting them control you.",
  "Taking a pause is not a sign of weakness; it is the source of inner restoration.",
  "Notice the physical ground supporting you right now. You are safe in this present moment.",
  "Wellness isn't about perfection; it is about self-compassion when things feel overwhelming.",
];

const DashboardPage = () => {
  const { user } = useAuth();
  const [moodEntries, setMoodEntries] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Daily tip based on day of month
  const dailyTip = DAILY_TIPS[new Date().getDate() % DAILY_TIPS.length];

  useEffect(() => {
    let isMounted = true;

    const fetchDashboardData = async () => {
      setLoading(true);
      setError('');
      try {
        const [moodRes, reminderRes] = await Promise.allSettled([
          getMoodHistory(),
          getReminders(),
        ]);

        if (!isMounted) return;

        if (moodRes.status === 'fulfilled' && moodRes.value?.entries) {
          setMoodEntries(moodRes.value.entries);
        }
        if (reminderRes.status === 'fulfilled' && reminderRes.value?.reminders) {
          setReminders(reminderRes.value.reminders);
        }
      } catch (err) {
        if (isMounted) {
          setError('Failed to fetch dashboard data. Please refresh.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchDashboardData();

    return () => {
      isMounted = false;
    };
  }, []);

  const recentMoods = moodEntries.slice(0, 3);
  const latestMood = moodEntries.length > 0 ? moodEntries[0].mood : null;

  return (
    <Box component="main" sx={{ py: { xs: 3, md: 5 }, width: '100%', overflowX: 'hidden' }}>
      <Container maxWidth="lg">
        {/* Welcome Header */}
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h3"
            component="h1"
            sx={{ fontWeight: 800, color: 'text.primary', mb: 0.5 }}
          >
            Welcome back, {user?.name || 'Friend'}!
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Here is an overview of your mental wellness journey today.
          </Typography>
        </Box>

        <AlertMessage severity="error" message={error} onClose={() => setError('')} />

        {/* Motivational Tip Card */}
        <Paper
          elevation={1}
          sx={{
            p: 3,
            mb: 4,
            borderRadius: '16px',
            background: 'linear-gradient(135deg, rgba(77, 182, 172, 0.15) 0%, rgba(206, 147, 216, 0.15) 100%)',
            border: '1px solid rgba(77, 182, 172, 0.3)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: 2,
          }}
        >
          <FormatQuoteIcon sx={{ fontSize: 36, color: 'primary.dark', transform: 'rotate(180deg)', flexShrink: 0 }} />
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'primary.dark', mb: 0.5 }}>
              DAILY MINDFULNESS REFLECTION
            </Typography>
            <Typography variant="body1" sx={{ fontStyle: 'italic', color: 'text.primary', lineHeight: 1.6 }}>
              "{dailyTip}"
            </Typography>
          </Box>
        </Paper>

        {/* Quick Stats Grid */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={4}>
            <Card
              elevation={1}
              sx={{
                p: 1.5,
                borderRadius: '14px',
                borderLeft: '5px solid #4DB6AC',
              }}
            >
              <CardContent>
                <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700 }}>
                  MOOD CHECK-INS
                </Typography>
                {loading ? (
                  <Skeleton width="40%" height={48} />
                ) : (
                  <Box sx={{ display: 'flex', alignItems: 'baseline', mt: 0.5 }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, color: 'primary.dark', mr: 1 }}>
                      {moodEntries.length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      total logged
                    </Typography>
                  </Box>
                )}
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                  {latestMood ? `Latest recorded: ${latestMood} ${MOOD_EMOJIS[latestMood] || ''}` : 'No moods logged yet'}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Card
              elevation={1}
              sx={{
                p: 1.5,
                borderRadius: '14px',
                borderLeft: '5px solid #CE93D8',
              }}
            >
              <CardContent>
                <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700 }}>
                  ACTIVE REMINDERS
                </Typography>
                {loading ? (
                  <Skeleton width="40%" height={48} />
                ) : (
                  <Box sx={{ display: 'flex', alignItems: 'baseline', mt: 0.5 }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, color: '#7b1fa2', mr: 1 }}>
                      {reminders.length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      scheduled routines
                    </Typography>
                  </Box>
                )}
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                  Helping you maintain consistency
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Card
              elevation={1}
              sx={{
                p: 1.5,
                borderRadius: '14px',
                borderLeft: '5px solid #29B6F6',
              }}
            >
              <CardContent>
                <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700 }}>
                  WELLNESS PRACTICE
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'baseline', mt: 0.5 }}>
                  <Typography variant="h3" sx={{ fontWeight: 700, color: '#0288d1', mr: 1 }}>
                    6
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    guided practices available
                  </Typography>
                </Box>
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                  Breathing, scans, & grounding
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Quick Action Buttons */}
        <Box sx={{ mb: 5 }}>
          <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
            Quick Actions
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                component={RouterLink}
                to="/mood"
                variant="contained"
                color="primary"
                startIcon={<MoodIcon />}
                sx={{
                  py: 1.5,
                  borderRadius: '10px',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                }}
              >
                Record Mood
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                component={RouterLink}
                to="/exercises"
                variant="outlined"
                color="primary"
                startIcon={<SelfImprovementIcon />}
                sx={{
                  py: 1.5,
                  borderRadius: '10px',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  borderWidth: '1.5px',
                  '&:hover': { borderWidth: '1.5px' },
                }}
              >
                View Exercises
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                component={RouterLink}
                to="/peer-support"
                variant="outlined"
                color="secondary"
                startIcon={<PeopleAltIcon />}
                sx={{
                  py: 1.5,
                  borderRadius: '10px',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  color: '#7b1fa2',
                  borderColor: '#CE93D8',
                  borderWidth: '1.5px',
                  '&:hover': {
                    borderWidth: '1.5px',
                    borderColor: '#7b1fa2',
                    backgroundColor: 'rgba(206, 147, 216, 0.1)',
                  },
                }}
              >
                Peer Support
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                component={RouterLink}
                to="/reminders"
                variant="outlined"
                startIcon={<AlarmIcon />}
                sx={{
                  py: 1.5,
                  borderRadius: '10px',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  color: '#0288d1',
                  borderColor: '#29B6F6',
                  borderWidth: '1.5px',
                  '&:hover': {
                    borderWidth: '1.5px',
                    borderColor: '#0288d1',
                    backgroundColor: 'rgba(41, 182, 246, 0.1)',
                  },
                }}
              >
                Set Reminder
              </Button>
            </Grid>
          </Grid>
        </Box>

        {/* Recent Mood History */}
        <Paper elevation={1} sx={{ p: { xs: 2.5, sm: 3.5 }, borderRadius: '16px' }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              mb: 2.5,
            }}
          >
            <Box>
              <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
                Recent Mood History
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Last 3 emotional check-in reflections
              </Typography>
            </Box>
            <Button
              component={RouterLink}
              to="/mood"
              endIcon={<ArrowForwardIcon />}
              sx={{ fontWeight: 600 }}
            >
              All Moods
            </Button>
          </Box>

          <Divider sx={{ mb: 2.5 }} />

          {loading ? (
            <Stack spacing={2}>
              <Skeleton height={50} />
              <Skeleton height={50} />
              <Skeleton height={50} />
            </Stack>
          ) : recentMoods.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <MoodIcon sx={{ fontSize: 48, color: 'text.secondary', opacity: 0.5, mb: 1 }} />
              <Typography variant="body1" sx={{ fontWeight: 600, color: 'text.primary' }}>
                No mood check-ins recorded yet.
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Check in today and take note of how your body and mind are feeling.
              </Typography>
              <Button
                component={RouterLink}
                to="/mood"
                variant="contained"
                color="primary"
                startIcon={<AddCircleOutlineIcon />}
              >
                Log First Mood
              </Button>
            </Box>
          ) : (
            <Stack spacing={2}>
              {recentMoods.map((entry) => {
                const dateObj = new Date(entry.date);
                const formattedDate = dateObj.toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                });

                return (
                  <Box
                    key={entry.id}
                    sx={{
                      p: 2,
                      borderRadius: '10px',
                      backgroundColor: 'background.default',
                      display: 'flex',
                      flexDirection: { xs: 'column', sm: 'row' },
                      alignItems: { xs: 'flex-start', sm: 'center' },
                      justifyContent: 'space-between',
                      gap: 1.5,
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Typography sx={{ fontSize: '2rem', lineHeight: 1 }} role="img" aria-label={entry.mood}>
                        {MOOD_EMOJIS[entry.mood] || '✨'}
                      </Typography>
                      <Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                            {entry.mood}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            • {formattedDate}
                          </Typography>
                        </Box>
                        {entry.notes && (
                          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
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
                        alignSelf: { xs: 'flex-end', sm: 'center' },
                      }}
                    />
                  </Box>
                );
              })}
            </Stack>
          )}
        </Paper>
      </Container>
    </Box>
  );
};

export default DashboardPage;
