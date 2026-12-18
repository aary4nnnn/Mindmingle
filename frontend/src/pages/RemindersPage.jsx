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
  Alert,
} from '@mui/material';
import AlarmIcon from '@mui/icons-material/Alarm';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import RepeatIcon from '@mui/icons-material/Repeat';
import SelfImprovementIcon from '@mui/icons-material/SelfImprovement';
import ReminderForm from '../components/ReminderForm';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';
import { createReminder, getReminders } from '../api/reminders';

const RemindersPage = () => {
  const [reminders, setReminders] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState('');
  const [createSuccess, setCreateSuccess] = useState('');
  const [listError, setListError] = useState('');

  const fetchRemindersList = async () => {
    setLoadingList(true);
    setListError('');
    try {
      const data = await getReminders();
      setReminders(data.reminders || []);
    } catch (err) {
      setListError(
        err.response?.data?.error ||
          err.message ||
          'Failed to load reminders.'
      );
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    fetchRemindersList();
  }, []);

  const handleCreateReminder = async ({ exercise, frequency, time }, resetCallback) => {
    setCreating(true);
    setCreateError('');
    setCreateSuccess('');
    try {
      const result = await createReminder({ exercise, frequency, time });
      setCreateSuccess(result.message || 'Reminder created successfully!');
      if (resetCallback) resetCallback();
      await fetchRemindersList();
    } catch (err) {
      setCreateError(
        err.response?.data?.error ||
          err.message ||
          'Failed to set reminder. Please try again.'
      );
    } finally {
      setCreating(false);
    }
  };

  return (
    <Box component="main" sx={{ py: { xs: 3, md: 5 }, width: '100%', overflowX: 'hidden' }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
            <AlarmIcon sx={{ color: 'primary.main', fontSize: 32 }} />
            <Typography variant="h3" component="h1" sx={{ fontWeight: 800 }}>
              Mindfulness Reminders
            </Typography>
          </Box>
          <Typography variant="body1" color="text.secondary">
            Set intentional pauses throughout your day to re-center, recharge, and maintain inner balance.
          </Typography>
        </Box>

        {/* Clear Notice Banner about Browser/Push Delivery */}
        <Alert
          severity="info"
          icon={<InfoOutlinedIcon />}
          sx={{
            mb: 4,
            borderRadius: '10px',
            backgroundColor: '#E1F5FE',
            color: '#01579b',
            '& .MuiAlert-icon': { color: '#0288d1' },
          }}
        >
          <strong>Account Saved Schedule:</strong> Reminders are saved to your account. Browser/push notification delivery is not yet available.
        </Alert>

        <Grid container spacing={4}>
          {/* Section 1: Create Reminder */}
          <Grid item xs={12} md={5}>
            <ReminderForm
              onSubmit={handleCreateReminder}
              loading={creating}
              error={createError}
              success={createSuccess}
              onClearStatus={() => {
                setCreateError('');
                setCreateSuccess('');
              }}
            />
          </Grid>

          {/* Section 2: My Reminders List */}
          <Grid item xs={12} md={7}>
            <Paper
              elevation={1}
              sx={{
                p: { xs: 2.5, sm: 3.5 },
                borderRadius: '12px',
                backgroundColor: '#FFFFFF',
                height: '100%',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <AlarmIcon sx={{ color: 'primary.dark', mr: 1.5 }} />
                  <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
                    My Scheduled Reminders ({reminders.length})
                  </Typography>
                </Box>
              </Box>

              <AlertMessage
                severity="error"
                message={listError}
                onClose={() => setListError('')}
              />

              {loadingList ? (
                <LoadingSpinner message="Loading your reminders..." minHeight="250px" />
              ) : reminders.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 6 }}>
                  <AlarmIcon sx={{ fontSize: 56, color: 'text.secondary', opacity: 0.35, mb: 1.5 }} />
                  <Typography variant="h6" color="text.secondary" gutterBottom>
                    No reminders set yet.
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Use the form on the left to schedule your first mindfulness break.
                  </Typography>
                </Box>
              ) : (
                <Stack spacing={2}>
                  {reminders.map((item) => (
                    <Card
                      key={item.id}
                      variant="outlined"
                      sx={{
                        borderRadius: '12px',
                        backgroundColor: 'background.default',
                        borderColor: 'rgba(0, 0, 0, 0.08)',
                        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                        '&:hover': {
                          borderColor: 'primary.light',
                          boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
                        },
                      }}
                    >
                      <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                        <Box
                          sx={{
                            display: 'flex',
                            flexDirection: { xs: 'column', sm: 'row' },
                            alignItems: { xs: 'flex-start', sm: 'center' },
                            justifyContent: 'space-between',
                            gap: 1.5,
                          }}
                        >
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Box
                              sx={{
                                width: 40,
                                height: 40,
                                borderRadius: '10px',
                                backgroundColor: 'rgba(77, 182, 172, 0.15)',
                                color: 'primary.dark',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                              }}
                            >
                              <SelfImprovementIcon />
                            </Box>
                            <Box>
                              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                                {item.exercise}
                              </Typography>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 0.25, flexWrap: 'wrap' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                  <RepeatIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                                  <Typography variant="caption" color="text.secondary">
                                    {item.frequency}
                                  </Typography>
                                </Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                  <AccessTimeIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                                  <Typography variant="caption" color="text.secondary">
                                    {item.time}
                                  </Typography>
                                </Box>
                              </Box>
                            </Box>
                          </Box>

                          <Chip
                            label={`${item.time} • ${item.frequency}`}
                            color="primary"
                            variant="outlined"
                            size="small"
                            sx={{
                              fontWeight: 600,
                              alignSelf: { xs: 'flex-end', sm: 'center' },
                            }}
                          />
                        </Box>
                      </CardContent>
                    </Card>
                  ))}
                </Stack>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default RemindersPage;
