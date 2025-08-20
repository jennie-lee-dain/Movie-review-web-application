import * as React from 'react';
import ReviewTitle from './ReviewTitle';
import ReviewBody from './ReviewBody';
import ReviewRating from './ReviewRating';
import MovieSelection from './MovieSelection';
//import all necessary libraries here, e.g., Material-UI Typography, as follows
import { useState, useEffect } from 'react';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import { Box } from '@mui/material';
import { teal, green } from '@mui/material/colors';

const Review = () => {

  // states declarations
  const [movies, setMovies] = useState([]);

  const [selectedMovie, setSelectedMovie] = useState('');
  const [enteredTitle, setEnteredTitle] = useState('');
  const [enteredReview, setEnteredReview] = useState('');
  const [selectedRating, setSelectedRating] = useState('');

  const [movieError, setMovieError] = useState('');
  const [titleError, setTitleError] = useState('');
  const [reviewError, setReviewError] = useState('')
  const [ratingError, setRatingError] = useState('')

  const [confirmationMessage, setConfirmationMessage] = useState('');
  const [confirmationMessageData, setConfirmationMessageData] = useState('');

  const [userID] = useState('1');

  // Load movie list on first render
  useEffect(() => {
    fetch('/api/movies')
      .then((res) => res.json())
      .then((data) => {
        setMovies(data);
      })
      .catch((err) => console.error('Failed to fetch movies:', err));
  }, []);

  // constants and functions declarations
  const handleSubmit = () => {
    let valid = true;

    // Reset error
    setMovieError('');
    setTitleError('');
    setReviewError('');
    setRatingError('');
    
    setConfirmationMessage('');
    setConfirmationMessageData('');

    // Validate movie selection
    if (!selectedMovie) {
      setMovieError('Select your movie');
      valid = false;
    }

    // Validate title input
    if (!enteredTitle) {
      setTitleError('Enter your review title');
      valid = false;
    }

    // Validate review input
    if (!enteredReview) {
      setReviewError('Enter your review');
      valid = false;
    }

    // Validate rating input
    if (!selectedRating) {
      setRatingError('Select the rating');
      valid = false;
    }
  
    // Set confirmation message
    if (valid) {
      fetch('/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({         
          reviewTitle: enteredTitle,
          reviewContent: enteredReview,
          reviewScore: Number(selectedRating),       
          userID: userID,            
          movieID: selectedMovie.movieID    
        })
      })
      .then((res) => res.json())
      .then((data) => {
        console.log('Review submitted:', data);
      
        const confirmMessage = `Your review has been received`;
        const confirmMessageData = `Movie: ${selectedMovie.movieName}\nReview Title: ${enteredTitle}\nReview Body: ${enteredReview}\nRating: ${selectedRating}`;
        
        setConfirmationMessage(confirmMessage);
        setConfirmationMessageData(confirmMessageData);
      })
      .catch((err) => {
        console.error('Failed to submit review:', err);
      });
    }
  };

  return (
    <>
    <Box p={4} sx={{ backgroundColor: '#e0f2f1' }}>
      <Grid container spacing={2} align='center' >
        {/* 1b) "Review a movie" typography */}
        <Grid item xs={12}>
          <Typography variant="h3" component="h1" sx={{ color: teal[900] }}>
            Review a movie
          </Typography>
        </Grid>

        {/* 1c) movie selection dropdown menu */}
        <Grid item xs={12}>
          <MovieSelection 
            id="movie-select"
            onChange={(event) => {
              setSelectedMovie(event.target.value);
              if (event.target.value) setMovieError('');
              if (event.target.value) setConfirmationMessage('');
            }} 
            movies={movies}
          />
          {movieError && (
            <Typography color='red' variant="body2">
              {movieError}
            </Typography>
          )}
        </Grid>

        {/* 1d) movie review title input */}
        <Grid item xs={12}>
          <ReviewTitle
            id="review-title"
            onChange={(event) => {
              setEnteredTitle(event.target.value);
              if (event.target.value) setTitleError('');
              if (event.target.value) setConfirmationMessage('');
            }}
          />
          {titleError && (
            <Typography color='red' variant="body2">
              {titleError}
            </Typography>
          )}
        </Grid>

        {/* 1e) movie review input */}
        <Grid item xs={12}>
          <ReviewBody
            id="review-body"
            onChange={(event) => {
              setEnteredReview(event.target.value);
              if (event.target.value) setReviewError('');
              if (event.target.value) setConfirmationMessage('');
            }}
            
          />
          {reviewError && (
            <Typography color='red' variant="body2">
              {reviewError}
            </Typography>
          )}
        </Grid>

        {/* 1f) movie rating input */}
        <Grid item xs={12}>
          <ReviewRating
            id="review-rating"
            onChange={(event) => {
              setSelectedRating(event.target.value);
              if (event.target.value) setRatingError('');
              if (event.target.value) setConfirmationMessage('');
            }}
          />
          {ratingError && (
            <Typography color='red' variant="body2">
              {ratingError}
            </Typography>
          )}
        </Grid>


        {/* 1g) Submit button MUI button component */}
        <Grid item xs={12}>
          <Button 
            id="submit-button" 
            variant="contained" 
            sx={{ 
              backgroundColor: teal[300], 
              '&:hover': {
                backgroundColor: teal[500]
              }
            }}
            onClick={handleSubmit}>
            Submit
          </Button>        
        </Grid>

        {/* 2b) show a confirmation message */}
        <Grid item xs={12}>
          <Typography 
            id="confirmation-message" 
            color={green['A400']} 
            variant="body1">
            {confirmationMessage}
          </Typography>
          <Typography 
            id="confirmation-message-data" // This to seperate the user data with the confirm message
            color={green['800']} 
            sx={{whiteSpace: 'pre-line', mt: 2 }} 
            variant="body2">
            {confirmationMessageData}
          </Typography>
        </Grid>

      </Grid>
    </Box>
    
    
    </>
  );
}

export default Review;
