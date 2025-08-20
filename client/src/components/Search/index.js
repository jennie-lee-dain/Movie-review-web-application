import React, { useState } from 'react';
import { TextField, Button, Typography, Grid, Box, Paper } from '@mui/material';
import { teal } from '@mui/material/colors';

const Search = () => {
  const [title, setTitle] = useState('');
  const [actor, setActor] = useState('');
  const [director, setDirector] = useState('');
  const [results, setResults] = useState([]);

  const handleSearch = () => {
    const query = { title, actor, director };

    fetch('/api/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(query),
    })
      .then(res => res.json())
      .then(data => setResults(data))
      .catch(err => console.error('Search failed:', err));
  };

  return (
    <Box p={4} sx={{ backgroundColor: '#e0f2f1' }}>
      <Typography variant="h3" component="h1" align="center" gutterBottom sx={{ color: teal[900] }}>
        Search Movies
      </Typography>

      <Grid container spacing={2} justifyContent="center">
        <Grid item xs={12} sm={6} md={4}>
          <Typography color={teal[300]} variant="body2" align="center">
            Please enter a Movie title:
          </Typography>
          <TextField
            id="search-title"
            label="Movie Title"
            variant="outlined"
            fullWidth
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            sx={{ backgroundColor: 'white',
                m :1,
                width: 600,
                '& label.Mui-focused': {
                  color: teal[700],
                },
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderColor: teal[500],
                  },
                  '&:hover fieldset': {
                    borderColor: teal[500],
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: teal[300],
                  },
                },
              }}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Typography color={teal[300]} variant="body2" align="center">
            Please enter Actor/Actress full name:
          </Typography>
          <TextField
            id="search-actor"
            label="Actor/Actress Name"
            variant="outlined"
            fullWidth
            value={actor}
            onChange={(e) => setActor(e.target.value)}
            sx={{ backgroundColor: 'white',
              m: 1,
              width: 600,
              '& label.Mui-focused': {
                color: teal[700],
              },
              '& .MuiOutlinedInput-root': {
                '& fieldset': {
                  borderColor: teal[500],
                },
                '&:hover fieldset': {
                  borderColor: teal[500],
                },
                '&.Mui-focused fieldset': {
                  borderColor: teal[300],
                },
              },
            }}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Typography color={teal[300]} variant="body2" align="center">
            Please enter Director full name:
          </Typography>
          <TextField
            id="search-director"
            label="Director Name"
            variant="outlined"
            fullWidth
            value={director}
            onChange={(e) => setDirector(e.target.value)}
            sx={{ backgroundColor: 'white',
              m: 1,
              width: 600,
              '& label.Mui-focused': {
                color: teal[700],
              },
              '& .MuiOutlinedInput-root': {
                '& fieldset': {
                  borderColor: teal[500],
                },
                '&:hover fieldset': {
                  borderColor: teal[500],
                },
                '&.Mui-focused fieldset': {
                  borderColor: teal[300],
                },
              },
            }}
          />
        </Grid>
        <Grid item xs={12} align="center">
          <Button
            id="search-button"
            variant="contained"
            onClick={handleSearch}
            sx={{ 
              backgroundColor: teal[300], 
              '&:hover': {
                backgroundColor: teal[500]
              }
            }}
          >
            Find Movies
          </Button>
        </Grid>
      </Grid>

      <Box mt={5}>
        {results.length > 0 ? (
          results.map((movie, index) => (
            <Paper key={index} sx={{ p: 2, mb: 3, border: '1px solid', color: teal[700], borderRadius: '8px' }}>
              <Typography variant="h6" sx={{ color: teal[900] }}>
                Movie Title: {movie.title}
              </Typography>
              <Typography>Movie Director(s): {movie.directors}</Typography>
              <Typography>Average Rating: {movie.average_rating ?? 'N/A'}</Typography>
              <Typography variant="body1" mt={2}>
                Reviews:
              </Typography>
              {movie.reviews.length > 0 ? (
                movie.reviews.map((review, i) => (
                  <Typography key={i} sx={{ whiteSpace: 'pre-line', color: teal[900] }}>
                    "{review}"
                  </Typography>
                ))
              ) : (
                <Typography>No reviews available.</Typography>
              )}
            </Paper>
          ))
        ) : (
          <Typography align="center" sx={{ color: teal[900] }}>No results found.</Typography>
        )}
      </Box>
    </Box>
  );
};

export default Search;