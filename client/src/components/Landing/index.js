import * as React from 'react';
import { Button, Typography, Grid, Box, Paper, Container } from '@mui/material';
import { teal } from '@mui/material/colors';
import { useNavigate } from 'react-router-dom';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        backgroundColor: teal[50],
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: 8,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={6}
          sx={{
            p: 5,
            textAlign: 'center',
            borderRadius: 4,
            backgroundColor: '#e0f2f1',
          }}
        >

          <Typography variant="h3" component="h1" gutterBottom sx={{ color: teal[900], fontWeight: 'bold' }}>
            Welcome to Movie Reviews! 🎥🎞️🍿
          </Typography>

          <Typography variant="body1" gutterBottom sx={{ color: teal[700], mb: 4 }}>
            Explore movies, search titles, leave your thoughts, and get recommendations!
          </Typography>

          <Grid container spacing={2} justifyContent="center">
            <Grid item>
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate('/search')}
                sx={{
                  backgroundColor: teal[600],
                  '&:hover': { backgroundColor: teal[800] },
                  px: 4,
                }}
              >
                Search Movies
              </Button>
            </Grid>

            <Grid item>
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate('/review')}
                sx={{
                  backgroundColor: teal[600],
                  '&:hover': { backgroundColor: teal[800] },
                  px: 4,
                }}
              >
                Review a Movie
              </Button>
            </Grid>

            <Grid item>
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate('/mypage')}
                sx={{
                  backgroundColor: teal[600],
                  '&:hover': { backgroundColor: teal[800] },
                  px: 4,
                }}
              >
                Get Recommendations
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default Landing;