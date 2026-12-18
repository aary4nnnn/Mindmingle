import React, { useState } from 'react';
import {
  Box,
  Button,
  Paper,
  TextField,
  Typography,
  Alert,
  CircularProgress,
  Chip,
  Card,
  CardContent,
} from '@mui/material';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import SecurityIcon from '@mui/icons-material/Security';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AlertMessage from './AlertMessage';

const PeerSupportForm = ({ onSubmit, loading = false, error = null, connectionResult = null, onClearStatus }) => {
  const [message, setMessage] = useState('');

  const handleMessageChange = (e) => {
    if (e.target.value.length <= 500) {
      setMessage(e.target.value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onClearStatus) onClearStatus();
    onSubmit({ message: message.trim() }, () => {
      setMessage('');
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
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 44,
            height: 44,
            borderRadius: '50%',
            backgroundColor: 'rgba(206, 147, 216, 0.2)',
            color: '#7b1fa2',
            mr: 2,
          }}
        >
          <PeopleAltIcon />
        </Box>
        <Box>
          <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
            Connect with a Peer Supporter
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Safe, respectful, and 100% anonymous listening space.
          </Typography>
        </Box>
      </Box>

      {/* Safety Notice */}
      <Alert
        severity="warning"
        icon={<SecurityIcon />}
        sx={{
          mb: 3,
          borderRadius: '8px',
          backgroundColor: '#FFF8E1',
          '& .MuiAlert-message': { fontSize: '0.9rem' },
        }}
      >
        <strong>Privacy & Safety Notice:</strong> Your identity is strictly anonymous. Never share personal information, phone numbers, addresses, or passwords in chat.
      </Alert>

      <AlertMessage
        severity="error"
        message={error}
        onClose={onClearStatus}
      />

      {connectionResult ? (
        <Card
          sx={{
            p: 1,
            backgroundColor: 'rgba(77, 182, 172, 0.08)',
            border: '2px solid #4DB6AC',
            borderRadius: '12px',
            mb: 3,
          }}
        >
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
              <CheckCircleIcon sx={{ color: 'success.main', mr: 1, fontSize: 28 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.dark' }}>
                Connection Initiated!
              </Typography>
            </Box>
            <Typography variant="body1" sx={{ mb: 2, color: 'text.primary' }}>
              You are now connected as{' '}
              <Chip
                label={connectionResult.anonymousAlias}
                color="primary"
                sx={{ fontWeight: 700, fontSize: '0.95rem' }}
              />
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.6 }}>
              Status: <strong>{connectionResult.status || 'pending'}</strong>. An anonymous peer partner will respond shortly. Please keep this session open or check back later.
            </Typography>
            <Button
              variant="outlined"
              color="primary"
              onClick={onClearStatus}
              size="small"
            >
              Start New Connection Request
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Typography variant="body2" sx={{ mb: 1, fontWeight: 500, color: 'text.primary' }}>
            What is on your mind? (Optional introduction)
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={4}
            id="peer-message"
            placeholder="Share what kind of support or listening ear you are looking for today..."
            value={message}
            onChange={handleMessageChange}
            helperText={`${message.length}/500 characters • Completely anonymous`}
            sx={{ mb: 2.5 }}
            inputProps={{
              maxLength: 500,
              'aria-label': 'Peer Support Message',
            }}
          />

          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, alignItems: 'center' }}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="large"
              disabled={loading}
              endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <PeopleAltIcon />}
              sx={{
                py: 1.2,
                px: 4,
                fontWeight: 600,
                width: { xs: '100%', sm: 'auto' },
              }}
            >
              {loading ? 'Connecting...' : 'Connect Anonymously'}
            </Button>

            <Typography variant="caption" color="text.secondary">
              A random alias will be automatically generated to protect your identity.
            </Typography>
          </Box>
        </Box>
      )}

      <Box
        sx={{
          mt: 3,
          pt: 2,
          borderTop: '1px solid rgba(0, 0, 0, 0.08)',
        }}
      >
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.5 }}>
          <strong>Community Guidelines & Reporting:</strong> All interactions are peer-based. Harassment, hateful speech, or inappropriate requests will result in account suspension. If someone makes you feel unsafe, you can end the session and report the interaction immediately.
        </Typography>
      </Box>
    </Paper>
  );
};

export default PeerSupportForm;
