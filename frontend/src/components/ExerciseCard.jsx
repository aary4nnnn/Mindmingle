import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Collapse,
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  Divider,
} from '@mui/material';
import SelfImprovementIcon from '@mui/icons-material/SelfImprovement';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

const ExerciseCard = ({ exercise }) => {
  const [expanded, setExpanded] = useState(false);

  const { id, title, description, instructions = [] } = exercise;

  const handleToggle = () => {
    setExpanded((prev) => !prev);
  };

  return (
    <Card
      elevation={1}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': {
          boxShadow: '0 6px 20px rgba(77, 182, 172, 0.2)',
          transform: 'translateY(-2px)',
        },
      }}
    >
      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: 1.5,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 42,
              height: 42,
              borderRadius: '50%',
              backgroundColor: 'rgba(77, 182, 172, 0.15)',
              color: 'primary.dark',
            }}
          >
            <SelfImprovementIcon />
          </Box>
          <Chip
            label={`${instructions.length} steps`}
            size="small"
            sx={{
              backgroundColor: 'rgba(206, 147, 216, 0.2)',
              color: '#6a1b9a',
              fontWeight: 600,
            }}
          />
        </Box>

        <Typography
          variant="h6"
          component="h2"
          gutterBottom
          sx={{ fontWeight: 600, color: 'text.primary' }}
        >
          {title}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
          {description}
        </Typography>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2, pt: 0, flexDirection: 'column', alignItems: 'stretch' }}>
        <Button
          fullWidth
          variant="outlined"
          color="primary"
          onClick={handleToggle}
          aria-expanded={expanded}
          aria-controls={`instructions-panel-${id}`}
          endIcon={expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
          sx={{
            borderWidth: '1.5px',
            '&:hover': { borderWidth: '1.5px' },
          }}
        >
          {expanded ? 'Hide Instructions' : 'View Instructions'}
        </Button>

        <Collapse in={expanded} timeout="auto" unmountOnExit sx={{ width: '100%' }}>
          <Box
            id={`instructions-panel-${id}`}
            sx={{
              mt: 2,
              p: 2,
              backgroundColor: 'background.default',
              borderRadius: '8px',
              border: '1px solid rgba(0, 0, 0, 0.06)',
            }}
          >
            <Typography
              variant="subtitle2"
              sx={{ fontWeight: 700, mb: 1, color: 'primary.dark' }}
            >
              Step-by-Step Guide
            </Typography>
            <Divider sx={{ mb: 1.5 }} />
            <List dense disablePadding>
              {instructions.map((step, idx) => (
                <ListItem
                  key={idx}
                  disableGutters
                  alignItems="flex-start"
                  sx={{ py: 0.75 }}
                >
                  <ListItemIcon sx={{ minWidth: 28, mt: '2px' }}>
                    <CheckCircleOutlineIcon
                      sx={{ fontSize: 18, color: 'primary.main' }}
                    />
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Typography
                        variant="body2"
                        sx={{ color: 'text.primary', lineHeight: 1.5 }}
                      >
                        <Box
                          component="span"
                          sx={{ fontWeight: 600, mr: 0.5, color: 'text.secondary' }}
                        >
                          Step {idx + 1}:
                        </Box>
                        {step}
                      </Typography>
                    }
                  />
                </ListItem>
              ))}
            </List>
          </Box>
        </Collapse>
      </CardActions>
    </Card>
  );
};

export default ExerciseCard;
