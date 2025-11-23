import React, { useContext, useState } from 'react';
import {
  AppBar,
  Toolbar,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from '@mui/material';
import { Link } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { ThemeContext } from '../ThemeContext';

import './Navbar.css';

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const smallScreenSidebarItems = [
    { label: 'About Us', to: '#' },
    { label: 'Contact Us', to: '#' },
    { label: 'Best Seller', to: '#' },
  ];

  return (
    <>
      <AppBar position="static" className="shadow-lg">
        <Toolbar className="flex bg-white dark:bg-gray-800 justify-between px-4">
          {/* Left side - small and medium screens: hamburger + logo */}
          <div className="flex items-center space-x-2 md:hidden">
            <IconButton
              edge="start"
              color="inherit"
              aria-label="menu"
              onClick={toggleSidebar}
              size="large"
              sx={{ color: theme === 'light' ? 'black' : 'white' }}
            >
              <MenuIcon />
            </IconButton>
            <Link to="/" className="font-bold text-xl flex items-center">
              <span className="text-purple-500 dark:text-purple-400 transition-colors">ar</span>
              <span className="bg-gradient-to-r from-purple-500 to-orange-500 bg-clip-text text-transparent">thub</span>
            </Link>
          </div>

          {/* Left side - large screens: logo only */}
          <div className="hidden md:flex items-center">
            <Link to="/" className="font-bold text-xl flex items-center">
              <span className="text-purple-500 dark:text-purple-400 transition-colors">ar</span>
              <span className="bg-gradient-to-r from-purple-500 to-orange-500 bg-clip-text text-transparent">thub</span>
            </Link>
          </div>

          {/* Right side - small and medium screens: login and profile */}
          <div className="flex items-center space-x-2 md:hidden">
            <Link to="/login">
              <Button color="inherit" sx={{ color: '#a855f7' }}>Login</Button>
            </Link>
            <Link to="/profile">
              <Button variant="contained" sx={{ background: 'linear-gradient(to right, #a855f7, #ec4899)', color: 'white', minWidth: 'auto' }}>
                <AccountCircleIcon color="white" />
              </Button>
            </Link>
          </div>

          {/* Right side - large screens: nav buttons, login, profile, theme toggle */}
          <div className="hidden md:flex items-center space-x-4">
            <Button color="inherit" sx={{ color: theme === 'light' ? 'black' : 'white' }}>About Us</Button>
            <Button color="inherit" sx={{ color: theme === 'light' ? 'black' : 'white' }}>Contact Us</Button>
            <Button color="inherit" sx={{ color: theme === 'light' ? 'black' : 'white' }}>Best Seller</Button>
            <Link to="/login"><Button color="inherit" sx={{ color: '#a855f7' }}>Login</Button></Link>
            <IconButton onClick={toggleTheme} color="inherit" sx={{ color: theme === 'light' ? 'black' : 'white' }}>
              {theme === 'light' ? <Brightness4Icon /> : <Brightness7Icon />}
            </IconButton>
            <Link to="/profile">
              <Button variant="contained" sx={{ background: 'linear-gradient(to right, #a855f7, #ec4899)', color: 'white', minWidth: 'auto' }}>
                <AccountCircleIcon color="white" />
              </Button>
            </Link>
          </div>
        </Toolbar>
      </AppBar>

      <Drawer anchor="left" open={sidebarOpen} onClose={toggleSidebar}>
        <List sx={{ width: 250, pt: 2, backgroundColor: theme === 'light' ? 'white' : '#1f2937', height: '100%' }}>
          {smallScreenSidebarItems.map((item, index) => (
            <ListItem key={index} disablePadding>
              <ListItemButton component={Link} to={item.to} onClick={toggleSidebar} sx={{ color: theme === 'light' ? 'black' : 'white' }}>
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          ))}
          <ListItem disablePadding>
            <ListItemButton onClick={() => { toggleTheme(); toggleSidebar(); }} sx={{ color: theme === 'light' ? 'black' : 'white' }}>
              <Brightness4Icon sx={{ mr: 1 }} />
            </ListItemButton>
          </ListItem>
        </List>
      </Drawer>
    </>
  );
};

export default Navbar;
