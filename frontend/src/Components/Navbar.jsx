import React, { useContext } from 'react';
import { AppBar, Toolbar, Button, IconButton } from '@mui/material';
import { Link } from 'react-router-dom';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { ThemeContext } from '../ThemeContext';

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <AppBar position="static" className="shadow-lg">
        {/* <h1 className='text-black dark:text-white'>Hello</h1> */}
      <Toolbar className="flex bg-white dark:bg-gray-800 justify-between px-4">
        <div className="flex font-bold text-xl">
          <Link to='/'>
            <span className="text-purple-500 dark:text-purple-400 transition-colors">ar</span><span className="bg-gradient-to-r from-purple-500 to-orange-500 bg-clip-text text-transparent">thub</span>
          </Link>
        </div>
        <div className="flex space-x-4 items-center">
          <Button color='inherit' className="text-black dark:text-white" sx={{ color: theme === 'light' ? 'black' : 'white' }}>
            About Us
          </Button>
          <Button color='inherit' className="text-black dark:text-white transition-colors" sx={{ color: theme === 'light' ? 'black' : 'white' }}>
            Contact Us
          </Button>
          <Button color='inherit' className="text-black dark:text-white transition-colors" sx={{ color: theme === 'light' ? 'black' : 'white' }}>
            Best Seller
          </Button>
          <Link to='/login'>
            <Button color='inherit' sx={{ color: '#a855f7' }}>
              Login
            </Button>
          </Link>
          {/* <Button variant="contained" sx={{ background: 'linear-gradient(to right, #a855f7, #ec4899)', color: 'white' }}>
            Profile
          </Button> */}
          <Link to='/profile'>
            <Button variant="contained" sx={{ background: 'linear-gradient(to right, #a855f7, #ec4899)', color: 'white', minWidth: 'auto' }}>
              <AccountCircleIcon color="white" />
            </Button>
          </Link>
          <IconButton onClick={toggleTheme} color="inherit" sx={{ color: theme === 'light' ? 'black' : 'white' }}>
            {theme === 'light' ? <Brightness4Icon /> : <Brightness7Icon />}
          </IconButton>
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;