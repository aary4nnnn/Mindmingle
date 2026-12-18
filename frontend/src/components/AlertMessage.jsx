import React from 'react';
import { Alert, AlertTitle, Box, Collapse, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const AlertMessage = ({
  severity = 'error',
  title,
  message,
  details,
  onClose,
  sx = {},
}) => {
  if (!message && (!details || details.length === 0)) {
    return null;
  }

  return (
    <Collapse in={Boolean(message || (details && details.length > 0))}>
      <Alert
        severity={severity}
        role="alert"
        action={
          onClose ? (
            <IconButton
              aria-label="close alert"
              color="inherit"
              size="small"
              onClick={onClose}
            >
              <CloseIcon fontSize="inherit" />
            </IconButton>
          ) : null
        }
        sx={{
          mb: 2,
          borderRadius: '8px',
          boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
          '& .MuiAlert-message': {
            width: '100%',
          },
          ...sx,
        }}
      >
        {title && <AlertTitle sx={{ fontWeight: 600 }}>{title}</AlertTitle>}
        {message && <Box sx={{ fontSize: '0.95rem' }}>{message}</Box>}
        {details && Array.isArray(details) && details.length > 0 && (
          <Box component="ul" sx={{ pl: 2, mt: 0.5, mb: 0 }}>
            {details.map((detail, index) => (
              <Box component="li" key={index} sx={{ fontSize: '0.9rem' }}>
                {typeof detail === 'string' ? detail : detail.msg || JSON.stringify(detail)}
              </Box>
            ))}
          </Box>
        )}
      </Alert>
    </Collapse>
  );
};

export default AlertMessage;
