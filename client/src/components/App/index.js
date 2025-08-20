import * as React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Button} from '@mui/material';

import Landing from '../Landing';
import Search from '../Search';
import Review from '../Review';
import MyPage from '../MyPage';

// This sub-component allows using useNavigate inside App
const NavigationBar = () => {
  const navigate = useNavigate();

  return (
    <AppBar position="static" sx={{ backgroundColor: '#2F9C95' }}> {/* Custom background color */}
      <Toolbar sx={{ justifyContent: 'center' }}>
          <Button color="inherit" id="nav-landing" onClick={() => navigate('/')}>
            Landing
          </Button>
          <Button color="inherit" id="nav-search" onClick={() => navigate('/Search')}>
            Search
          </Button>
          <Button color="inherit" id="nav-review" onClick={() => navigate('/Review')}>
            Review
          </Button>
          <Button color="inherit" id="nav-myPage" onClick={() => navigate('/MyPage')}>
            Recommendations
          </Button>
      </Toolbar>
    </AppBar>
  );
};

const App = () => {
  return (
    <Router>
      <NavigationBar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/Search" element={<Search />} />
        <Route path="/Review" element={<Review />} />
        <Route path="/MyPage" element={<MyPage />} />
      </Routes>
    </Router>
  );
};

export default App;




 