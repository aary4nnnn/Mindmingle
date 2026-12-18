import React, { useState } from 'react';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Container,
  Divider,
  Avatar,
  Chip,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import SpaIcon from '@mui/icons-material/Spa';
import DashboardIcon from '@mui/icons-material/Dashboard';
import SelfImprovementIcon from '@mui/icons-material/SelfImprovement';
import MoodIcon from '@mui/icons-material/Mood';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import AlarmIcon from '@mui/icons-material/Alarm';
import LogoutIcon from '@mui/icons-material/Logout';
import LoginIcon from '@mui/icons-material/Login';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import { useAuth } from '../context/AuthContext';

const NAV_ITEMS = [
  { label: 'Dashboard', path: '/dashboard', icon: <DashboardIcon /> },
  { label: 'Exercises', path: '/exercises', icon: <SelfImprovementIcon /> },
  { label: 'Mood Tracker', path: '/mood', icon: <MoodIcon /> },
  { label: 'Peer Support', path: '/peer-support', icon: <PeopleAltIcon /> },
  { label: 'Reminders', path: '/reminders', icon: <AlarmIcon /> },
];

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleDrawerToggle = () => {
    setDrawerOpen((prev) => !prev);
  };

  const handleLogout = () => {
    logout();
    setDrawerOpen(false);
    navigate('/');
  };

  const isCurrent = (path) => location.pathname === path;

  return (
    <AppBar
      position="sticky"
      elevation={1}
      sx={{
        backgroundColor: '#FFFFFF',
        color: 'text.primary',
        borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between', minHeight: 64 }}>
          {/* Logo / Brand */}
          <Box
            component={RouterLink}
            to={isAuthenticated ? '/dashboard' : '/'}
            sx={{
              display: 'flex',
              alignItems: 'center',
              textDecoration: 'none',
              color: 'text.primary',
              '&:hover': { textDecoration: 'none' },
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 38,
                height: 38,
                borderRadius: '10px',
                backgroundColor: 'primary.main',
                color: '#FFFFFF',
                mr: 1.5,
                boxShadow: '0 2px 8px rgba(77, 182, 172, 0.4)',
              }}
            >
              <SpaIcon sx={{ fontSize: 24 }} />
            </Box>
            <Typography
              variant="h6"
              component="div"
              sx={{
                fontWeight: 700,
                letterSpacing: '-0.5px',
                color: 'text.primary',
              }}
            >
              Mind<Box component="span" sx={{ color: 'primary.main' }}>mingle</Box>
            </Typography>
          </Box>

          {/* Desktop Navigation Links (Auth only) */}
          {isAuthenticated && (
            <Box
              sx={{
                display: { xs: 'none', md: 'flex' },
                alignItems: 'center',
                gap: 1,
              }}
            >
              {NAV_ITEMS.map((item) => (
                <Button
                  key={item.path}
                  component={RouterLink}
                  to={item.path}
                  startIcon={item.icon}
                  sx={{
                    color: isCurrent(item.path) ? 'primary.main' : 'text.secondary',
                    fontWeight: isCurrent(item.path) ? 700 : 500,
                    borderRadius: '8px',
                    px: 1.5,
                    backgroundColor: isCurrent(item.path)
                      ? 'rgba(77, 182, 172, 0.1)'
                      : 'transparent',
                    '&:hover': {
                      backgroundColor: 'rgba(77, 182, 172, 0.15)',
                      color: 'primary.dark',
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          )}

          {/* Desktop Right Side (Auth vs Non-Auth) */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1.5 }}>
            {isAuthenticated ? (
              <>
                <Chip
                  avatar={
                    <Avatar sx={{ bgcolor: 'secondary.main', color: '#212121', fontWeight: 700 }}>
                      {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                    </Avatar>
                  }
                  label={user?.name || 'User'}
                  variant="outlined"
                  sx={{ borderColor: 'rgba(0,0,0,0.12)', fontWeight: 600 }}
                />
                <Button
                  variant="outlined"
                  color="inherit"
                  size="small"
                  onClick={handleLogout}
                  startIcon={<LogoutIcon />}
                  sx={{
                    borderColor: 'rgba(0,0,0,0.2)',
                    '&:hover': { borderColor: 'error.main', color: 'error.main' },
                  }}
                >
                  Log Out
                </Button>
              </>
            ) : (
              <>
                <Button
                  component={RouterLink}
                  to="/login"
                  variant="text"
                  color="inherit"
                  startIcon={<LoginIcon />}
                  sx={{ fontWeight: 600 }}
                >
                  Log In
                </Button>
                <Button
                  component={RouterLink}
                  to="/signup"
                  variant="contained"
                  color="primary"
                  startIcon={<PersonAddIcon />}
                  sx={{ fontWeight: 600 }}
                >
                  Get Started
                </Button>
              </>
            )}
          </Box>

          {/* Mobile Hamburger Button */}
          <IconButton
            color="inherit"
            aria-label="open navigation menu"
            edge="end"
            onClick={handleDrawerToggle}
            sx={{ display: { md: 'none' }, minHeight: 44, minWidth: 44 }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={handleDrawerToggle}
        PaperProps={{
          sx: {
            width: 280,
            p: 2,
            display: 'flex',
            flexDirection: 'column',
          },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <SpaIcon sx={{ color: 'primary.main', mr: 1 }} />
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Mindmingle
            </Typography>
          </Box>
          <IconButton
            onClick={handleDrawerToggle}
            aria-label="close navigation menu"
            sx={{ minHeight: 44, minWidth: 44 }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ mb: 2 }} />

        {isAuthenticated && user && (
          <Box sx={{ mb: 2, p: 1.5, backgroundColor: 'background.default', borderRadius: '8px' }}>
            <Typography variant="caption" color="text.secondary">
              Signed in as
            </Typography>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
              {user.name}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {user.email}
            </Typography>
          </Box>
        )}

        <List sx={{ flexGrow: 1 }}>
          {isAuthenticated ? (
            <>
              {NAV_ITEMS.map((item) => (
                <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
                  <ListItemButton
                    component={RouterLink}
                    to={item.path}
                    onClick={handleDrawerToggle}
                    selected={isCurrent(item.path)}
                    sx={{
                      borderRadius: '8px',
                      minHeight: 44,
                      '&.Mui-selected': {
                        backgroundColor: 'rgba(77, 182, 172, 0.15)',
                        color: 'primary.dark',
                        fontWeight: 700,
                        '& .MuiListItemIcon-root': {
                          color: 'primary.main',
                        },
                      },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 40, color: isCurrent(item.path) ? 'primary.main' : 'inherit' }}>
                      {item.icon}
                    </ListItemIcon>
                    <ListItemText primary={item.label} />
                  </ListItemButton>
                </ListItem>
              ))}
            </>
          ) : (
            <>
              <ListItem disablePadding sx={{ mb: 1 }}>
                <ListItemButton
                  component={RouterLink}
                  to="/"
                  onClick={handleDrawerToggle}
                  sx={{ borderRadius: '8px', minHeight: 44 }}
                >
                  <ListItemIcon sx={{ minWidth: 40 }}>
                    <SpaIcon />
                  </ListItemIcon>
                  <ListItemText primary="Home" />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding sx={{ mb: 1 }}>
                <ListItemButton
                  component={RouterLink}
                  to="/login"
                  onClick={handleDrawerToggle}
                  sx={{ borderRadius: '8px', minHeight: 44 }}
                >
                  <ListItemIcon sx={{ minWidth: 40 }}>
                    <LoginIcon />
                  </ListItemIcon>
                  <ListItemText primary="Log In" />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding>
                <ListItemButton
                  component={RouterLink}
                  to="/signup"
                  onClick={handleDrawerToggle}
                  sx={{
                    borderRadius: '8px',
                    minHeight: 44,
                    backgroundColor: 'primary.main',
                    color: '#FFFFFF',
                    '&:hover': { backgroundColor: 'primary.dark' },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 40, color: '#FFFFFF' }}>
                    <PersonAddIcon />
                  </ListItemIcon>
                  <ListItemText primary="Get Started" />
                </ListItemButton>
              </ListItem>
            </>
          )}
        </List>

        {isAuthenticated && (
          <Box sx={{ pt: 2, borderTop: '1px solid rgba(0, 0, 0, 0.08)' }}>
            <Button
              fullWidth
              variant="outlined"
              color="error"
              onClick={handleLogout}
              startIcon={<LogoutIcon />}
              sx={{ minHeight: 44, borderRadius: '8px' }}
            >
              Log Out
            </Button>
          </Box>
        )}
      </Drawer>
    </AppBar>
  );
};

export default Navbar;
