import React, { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Alert,
  Card,
  CardContent,
  Stack,
  Divider,
} from '@mui/material';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import ReportProblemOutlinedIcon from '@mui/icons-material/ReportProblemOutlined';
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk';
import LockIcon from '@mui/icons-material/Lock';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PeerSupportForm from '../components/PeerSupportForm';
import { connectPeerSupport } from '../api/peerSupport';

const PeerSupportPage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [connectionResult, setConnectionResult] = useState(null);

  const handleConnect = async ({ message }, resetCallback) => {
    setLoading(true);
    setError('');
    try {
      const data = await connectPeerSupport({ message });
      setConnectionResult(data);
      if (resetCallback) resetCallback();
    } catch (err) {
      setError(
        err.response?.data?.error ||
          err.message ||
          'Failed to connect with peer support. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClearStatus = () => {
    setError('');
    setConnectionResult(null);
  };

  return (
    <Box component="main" sx={{ py: { xs: 3, md: 5 }, width: '100%', overflowX: 'hidden' }}>
      <Container maxWidth="lg">
        {/* Important Crisis Disclaimer Banner */}
        <Alert
          severity="error"
          icon={<ReportProblemOutlinedIcon sx={{ fontSize: 24 }} />}
          sx={{
            mb: 4,
            borderRadius: '12px',
            '& .MuiAlert-message': { width: '100%' },
          }}
        >
          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5 }}>
            Medical & Crisis Disclaimer
          </Typography>
          <Typography variant="body2" sx={{ lineHeight: 1.5 }}>
            Peer support is not a substitute for professional mental health care. If you are in crisis, experiencing thoughts of self-harm, or facing a psychological emergency, please immediately call or text emergency medical services (988 in the US/Canada, 112 in Europe, or your local emergency number).
          </Typography>
        </Alert>

        {/* Page Title & Intro */}
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
            <PeopleAltIcon sx={{ color: '#7b1fa2', fontSize: 32 }} />
            <Typography variant="h3" component="h1" sx={{ fontWeight: 800 }}>
              Peer Support Community
            </Typography>
          </Box>
          <Typography variant="body1" color="text.secondary">
            Connect anonymously with peers who understand. A safe haven for shared strength, non-judgmental empathy, and mutual encouragement.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {/* Main Peer Connection Form */}
          <Grid item xs={12} md={7}>
            <PeerSupportForm
              onSubmit={handleConnect}
              loading={loading}
              error={error}
              connectionResult={connectionResult}
              onClearStatus={handleClearStatus}
            />
          </Grid>

          {/* Guidelines and Crisis Resources Sidebar */}
          <Grid item xs={12} md={5}>
            <Stack spacing={3}>
              <Card
                elevation={1}
                sx={{
                  borderRadius: '12px',
                  backgroundColor: '#FFFFFF',
                  borderTop: '4px solid #CE93D8',
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <LockIcon sx={{ color: '#7b1fa2', mr: 1 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      How Anonymous Matching Works
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.6 }}>
                    1. When you initiate a connection, our system assigns you a completely randomized pseudonym (e.g., <em>AnonymousUser_a1b2c3</em>).
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.6 }}>
                    2. Your real name, email, and identity are never revealed to peer supporters or other community members.
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                    3. Chat sessions are private and focused exclusively on empathetic listening and validation.
                  </Typography>
                </CardContent>
              </Card>

              <Card
                elevation={1}
                sx={{
                  borderRadius: '12px',
                  backgroundColor: '#FFFFFF',
                  borderTop: '4px solid #4DB6AC',
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <PhoneInTalkIcon sx={{ color: 'primary.dark', mr: 1 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      24/7 Professional Resources
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Trained counselors are available around the clock at no charge:
                  </Typography>

                  <Stack spacing={1.5}>
                    <Box sx={{ p: 1.5, backgroundColor: 'background.default', borderRadius: '8px' }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        Suicide & Crisis Lifeline
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Call or Text: <strong>988</strong> (Available 24/7)
                      </Typography>
                    </Box>

                    <Box sx={{ p: 1.5, backgroundColor: 'background.default', borderRadius: '8px' }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        Crisis Text Line
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Text <strong>HOME</strong> to <strong>741741</strong>
                      </Typography>
                    </Box>

                    <Box sx={{ p: 1.5, backgroundColor: 'background.default', borderRadius: '8px' }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        International Emergency
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Visit <strong>findahelpline.com</strong> for country-specific hotlines.
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default PeerSupportPage;
