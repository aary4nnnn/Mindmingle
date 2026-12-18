import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Button,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  Stack,
} from '@mui/material';
import SpaIcon from '@mui/icons-material/Spa';
import SelfImprovementIcon from '@mui/icons-material/SelfImprovement';
import MoodIcon from '@mui/icons-material/Mood';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import AlarmIcon from '@mui/icons-material/Alarm';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useAuth } from '../context/AuthContext';

const FEATURES = [
  {
    icon: <SelfImprovementIcon sx={{ fontSize: 36, color: '#00867d' }} />,
    title: 'Mindfulness Exercises',
    description:
      'Curated breathing patterns, guided body scans, and grounding techniques to center your mind and relieve acute stress.',
    colorBg: 'rgba(77, 182, 172, 0.12)',
  },
  {
    icon: <MoodIcon sx={{ fontSize: 36, color: '#f57c00' }} />,
    title: 'Daily Mood Tracking',
    description:
      'Record emotional states with simple emoji taps and personal reflection notes. Visualize your emotional trends over time.',
    colorBg: 'rgba(255, 167, 38, 0.12)',
  },
  {
    icon: <PeopleAltIcon sx={{ fontSize: 36, color: '#7b1fa2' }} />,
    title: 'Anonymous Peer Support',
    description:
      'Connect anonymously with empathetic peers in a confidential, safe environment designed for mutual encouragement and active listening.',
    colorBg: 'rgba(206, 147, 216, 0.2)',
  },
  {
    icon: <AlarmIcon sx={{ fontSize: 36, color: '#1976d2' }} />,
    title: 'Wellness Reminders',
    description:
      'Set customized reminders for daily and weekly meditation sessions so your self-care practices become lasting healthy habits.',
    colorBg: 'rgba(41, 182, 246, 0.15)',
  },
];

const LandingPage = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Box component="main" sx={{ width: '100%', overflowX: 'hidden' }}>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, rgba(77, 182, 172, 0.9) 0%, rgba(206, 147, 216, 0.85) 100%)',
          color: '#FFFFFF',
          pt: { xs: 8, md: 12 },
          pb: { xs: 8, md: 12 },
          position: 'relative',
        }}
      >
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(10px)',
              borderRadius: '30px',
              px: 2.5,
              py: 0.8,
              mb: 3,
            }}
          >
            <SpaIcon sx={{ mr: 1, fontSize: 20 }} />
            <Typography variant="body2" sx={{ fontWeight: 600, letterSpacing: 0.5 }}>
              EVIDENCE-BASED MENTAL WELLNESS
            </Typography>
          </Box>

          <Typography
            variant="h1"
            component="h1"
            sx={{
              fontWeight: 800,
              letterSpacing: '-1px',
              mb: 2.5,
              textShadow: '0 2px 10px rgba(0,0,0,0.15)',
            }}
          >
            Mindmingle
          </Typography>

          <Typography
            variant="h4"
            component="p"
            sx={{
              fontWeight: 400,
              mb: 3,
              opacity: 0.95,
              maxWidth: 700,
              mx: 'auto',
            }}
          >
            Your mental wellness companion
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: '1.05rem', md: '1.2rem' },
              mb: 4,
              opacity: 0.9,
              maxWidth: 620,
              mx: 'auto',
              lineHeight: 1.6,
            }}
          >
            Cultivate calm, monitor your emotions, practice grounding exercises, and receive anonymous peer encouragement — all in one safe, supportive sanctuary.
          </Typography>

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            justifyContent="center"
            sx={{ width: { xs: '100%', sm: 'auto' } }}
          >
            {isAuthenticated ? (
              <Button
                component={RouterLink}
                to="/dashboard"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  backgroundColor: '#FFFFFF',
                  color: 'primary.dark',
                  fontWeight: 700,
                  fontSize: '1.05rem',
                  py: 1.5,
                  px: 4,
                  '&:hover': {
                    backgroundColor: '#F0F4F8',
                  },
                }}
              >
                Go to Dashboard
              </Button>
            ) : (
              <>
                <Button
                  component={RouterLink}
                  to="/signup"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    backgroundColor: '#FFFFFF',
                    color: 'primary.dark',
                    fontWeight: 700,
                    fontSize: '1.05rem',
                    py: 1.5,
                    px: 4,
                    '&:hover': {
                      backgroundColor: '#F0F4F8',
                    },
                  }}
                >
                  Get Started Free
                </Button>
                <Button
                  component={RouterLink}
                  to="/login"
                  variant="outlined"
                  size="large"
                  sx={{
                    borderColor: '#FFFFFF',
                    color: '#FFFFFF',
                    fontWeight: 600,
                    fontSize: '1.05rem',
                    py: 1.5,
                    px: 4,
                    borderWidth: '2px',
                    '&:hover': {
                      borderWidth: '2px',
                      borderColor: '#FFFFFF',
                      backgroundColor: 'rgba(255, 255, 255, 0.15)',
                    },
                  }}
                >
                  Log In
                </Button>
              </>
            )}
          </Stack>
        </Container>
      </Box>

      {/* Feature Highlights Grid */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 10 } }}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant="overline"
            sx={{ color: 'primary.dark', fontWeight: 700, letterSpacing: 1.2 }}
          >
            EVERYTHING YOU NEED
          </Typography>
          <Typography
            variant="h2"
            component="h2"
            sx={{ fontWeight: 700, color: 'text.primary', mt: 1, mb: 2 }}
          >
            Designed for Peace of Mind
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 640, mx: 'auto', fontSize: '1.05rem' }}
          >
            Mindmingle blends mindful relaxation tools with private tracking and human connection so you never have to navigate stress alone.
          </Typography>
        </Box>

        <Grid container spacing={3.5}>
          {FEATURES.map((feature, idx) => (
            <Grid item xs={12} sm={6} md={3} key={idx}>
              <Card
                elevation={1}
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: '16px',
                  p: 1,
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                  },
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box
                    sx={{
                      width: 64,
                      height: 64,
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: feature.colorBg,
                      mb: 2.5,
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Typography
                    variant="h6"
                    component="h3"
                    gutterBottom
                    sx={{ fontWeight: 700, color: 'text.primary' }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Wellness Commitment Section */}
      <Box sx={{ backgroundColor: '#FFFFFF', py: 8, borderTop: '1px solid rgba(0,0,0,0.06)' }}>
        <Container maxWidth="md">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h3" sx={{ fontWeight: 700, mb: 2, color: 'text.primary' }}>
                A Safe & Respectful Sanctuary
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
                Your mental wellness journey is deeply personal. Mindmingle ensures privacy at every touchpoint.
              </Typography>
              <Stack spacing={1.5}>
                {[
                  'Zero data selling or third-party ads',
                  'Completely anonymized peer support aliases',
                  'Flexible, pressure-free mindfulness schedules',
                  'Validated relaxation routines',
                ].map((item, i) => (
                  <Box key={i} sx={{ display: 'flex', alignItems: 'center' }}>
                    <CheckCircleOutlineIcon sx={{ color: 'success.main', mr: 1.5, fontSize: 22 }} />
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {item}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Grid>
            <Grid item xs={12} md={6} sx={{ textAlign: 'center' }}>
              <Box
                sx={{
                  p: 4,
                  backgroundColor: 'background.default',
                  borderRadius: '16px',
                  border: '1px solid rgba(77, 182, 172, 0.25)',
                }}
              >
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, color: 'primary.dark' }}>
                  Ready to start your journey?
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Join Mindmingle today and take the first step toward sustained calm.
                </Typography>
                <Button
                  component={RouterLink}
                  to="/signup"
                  variant="contained"
                  color="primary"
                  size="large"
                  fullWidth
                  sx={{ py: 1.4, fontWeight: 700 }}
                >
                  Create Your Free Account
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default LandingPage;
