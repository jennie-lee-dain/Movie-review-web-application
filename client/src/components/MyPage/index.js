/**
 * MyPage Component by Jennie Lee
 * ----------------
 * This page allows users to receive personalized movie recommendations based on:
 *   1. A selected genre (via the 'movies_genres' table)
 *   2. A selected movie they liked (by matching actors or directors)
 * 
 * Features:
 * - Dropdowns populated from the backend for genre and movie selection
 * - Fetches recommendations using POST requests to the server
 * - Displays results with movie title, director name, and average rating
 * - Recommendations are given based on the average ratings and recommends the top 5 movies
 * 
 * Comment Functionality:
 * - A new MySQL table named 'recommendation_comments' was created for user feedback
 * - This table stores: 
 *     - `commentID` (auto-increment primary key)
 *     - `userID` (integer, identifying the user)
 *     - `commentContent` (text of the user's comment)
 * - To create this table in SQL:
 *    CREATE TABLE recommendation_comments (
        commentID INT AUTO_INCREMENT,
        commentContent VARCHAR(200),
        userID INT NOT NULL,
        PRIMARY KEY (commentID),
        FOREIGN KEY (userID) REFERENCES User(userID)
      );
 * - Users can submit feedback on the recommendations
 * - Submitted comments are saved to the database and displayed in a list below the form
 * - A confirmation message appears upon submission and disappears when user starts typing a new comment
 * 
 * - The consistent teal theme was added using Material UI for styling.
 * 
 *    ENJOY YOUR RECOMMENDATIONS !
 */

import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  TextField,
  Grid,
  Paper
} from '@mui/material';
import { teal } from '@mui/material/colors';

const MyPage = () => {
  const [genres, setGenres] = useState([]);
  const [movies, setMovies] = useState([]);

  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedMovieID, setSelectedMovieID] = useState('');

  const [recommendations, setRecommendations] = useState([]);

  const [comments, setComments] = useState([]); 
  const [newComment, setNewComment] = useState('');
  const [confirmationMessage, setConfirmationMessage] = useState('');

  useEffect(() => {
    fetch('/api/genres') // get genres
      .then((res) => res.json())
      .then((data) => setGenres(data))
      .catch(err => console.error('Failed to load genres', err));

    fetch('/api/movies') // get movies
      .then((res) => res.json())
      .then((data) => setMovies(data))
      .catch(err => console.error('Failed to fetch movies:', err));

    fetch('/api/recommendation_comments') // get comments
      .then((res) => res.json())
      .then((data) => setComments(data))
      .catch(err => console.error('Failed to fetch comments:', err));
  }, []);

  const handleGenreRecommend = () => {  // submitting genre for recommendation
    if (!selectedGenre) return;
    fetch('/api/recommendations/genre', { 
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ genre: selectedGenre })
    })
      .then(res => res.json())
      .then(data => setRecommendations(data))
      .catch(err => console.error('Genre rec error:', err));
  };

  const handleMovieRecommend = () => { // submitting movie for recommendation
    if (!selectedMovieID) return;
    fetch('/api/recommendations/movie', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ movieID: selectedMovieID })
    })
      .then(res => res.json())
      .then(data => setRecommendations(data))
      .catch(err => console.error('Movie rec error:', err));
  };

  const handleCommentSubmit = () => { // submitting comment to comment section
    if (!newComment.trim()) return;

    const commentData = {
      commentContent: newComment,
      userID: 1 //setting user Id as 1 as a default
    };

    fetch('/api/recommendation_comments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(commentData)
    })
      .then(res => res.json())
      .then(() => {
        setNewComment('');
        setConfirmationMessage('Thanks for your feedback!');
        return fetch('/api/recommendation_comments');
      })
      .then(res => res.json())
      .then(updatedComments => {
        setComments(updatedComments);
      })
      .catch(err => console.error('Failed to submit comment:', err));
  };

  return (
    <Box p={4} sx={{ backgroundColor: '#e0f2f1' }}>
      <Typography variant="h4" gutterBottom align="center" sx={{ color: teal[900] }}>
        Personalized Movie Recommendations
      </Typography>

      <Grid container spacing={4} justifyContent="center">
        {/* Genre Recs */}
        <Grid item xs={12} md={5}>
          <Typography color={teal[300]} variant="body1" align="center">
            Please select a genre for recommendations:
          </Typography>
          <FormControl fullWidth 
              sx={{ mb: 2,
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
              }}>
            <InputLabel color='secondary'>Choose a Genre</InputLabel>
            <Select
                id="select-recommendation-genre"
                label="Choose a genre"
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                sx={{ backgroundColor: 'white' }}
              >
                {genres.map((genre) => (
                  <MenuItem key={genre} value={genre}>
                    {genre}
                  </MenuItem>
                ))}
              </Select>
          </FormControl>
          <Button
            fullWidth
            variant="contained"
            onClick={handleGenreRecommend}
            sx={{ backgroundColor: teal[300], '&:hover': { backgroundColor: teal[500] }, mb: 1 }}
          >
            Recommend Based on Genre
          </Button>
          <Button
            fullWidth
            variant="outlined"
            onClick={() => setSelectedGenre('')}
            sx={{ color: teal[700], borderColor: teal[500], '&:hover': { borderColor: teal[700] } }}
          >
            Clear Genre
          </Button>
        </Grid>

        {/* Movie Recs */}
        <Grid item xs={12} md={5}>
          <Typography color={teal[300]} variant="body1" align="center">
            Please select a genre for recommendations:
          </Typography>
          <FormControl fullWidth 
              sx={{ mb: 2,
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
              }}>
            <InputLabel color='secondary'>Choose a Movie</InputLabel>
            <Select
              id="select-recommendation-movie"
              label="Choose a movie"
              value={selectedMovieID}
              onChange={(e) => setSelectedMovieID(e.target.value)}
              sx={{ backgroundColor: 'white'}}
            >
              {movies.map((movie) => (
                <MenuItem key={movie.movieID} value={movie.movieID}>
                  {movie.movieName}
                </MenuItem>
              ))}
            </Select>

          </FormControl>
          <Button
            fullWidth
            variant="contained"
            onClick={handleMovieRecommend}
            sx={{ backgroundColor: teal[300], '&:hover': { backgroundColor: teal[500] }, mb: 1 }}
          >
            Recommend Based on Movie
          </Button>
          <Button
            fullWidth
            variant="outlined"
            onClick={() => setSelectedMovieID('')}
            sx={{ color: teal[700], borderColor: teal[500], '&:hover': { borderColor: teal[700] } }}
          >
            Clear Movie
          </Button>
        </Grid>
      </Grid>

      {/* Recommendations */}
      <Box mt={5}>
        <Typography variant="h5" gutterBottom sx={{ color: teal[800] }}>
          Recommendations:
        </Typography>
        {recommendations.length === 0 ? (
          <Typography>No recommendations yet.</Typography>
        ) : (
          <Grid container spacing={2}>
            {recommendations.map((rec, idx) => (
              <Grid item xs={12} md={6} key={idx}>
                <Paper elevation={3} sx={{ p: 2, borderLeft: `5px solid ${teal[300]}` }}>
                  <Typography variant="h6" sx={{ color: teal[700] }}>{rec.title}</Typography>
                  <Typography sx={{ color: teal[900] }}>Director: {rec.director || 'N/A'}</Typography>
                  <Typography sx={{ color: teal[900] }}>Avg Rating: {rec.average_rating || 'N/A'}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      {/* Comment Form */}
      <Box mt={5}>
        <Typography variant="h6" gutterBottom sx={{ color: teal[800] }}>
          Leave a Comment on your Recommendations:
        </Typography>
        <TextField
          fullWidth
          multiline
          minRows={3}
          placeholder="Your comments..."
          value={newComment}
          onChange={(e) => {
            setNewComment(e.target.value);
            if (e.target.value) setConfirmationMessage('');
          }}
          onFocus={() => setConfirmationMessage('')}
          sx={{
            '& label.Mui-focused': { color: teal[700] },
            '& .MuiOutlinedInput-root': {
              '& fieldset': { borderColor: teal[500] },
              '&:hover fieldset': { borderColor: teal[500] },
              '&.Mui-focused fieldset': { borderColor: teal[300] },
            },
          }}
        />
        <Button
          variant="contained"
          sx={{ mt: 2, backgroundColor: teal[300], '&:hover': { backgroundColor: teal[500] } }}
          onClick={handleCommentSubmit}
        >
          Submit Comment
        </Button>
        {confirmationMessage && (
          <Typography variant="body2" sx={{ mt: 1, color: teal[700] }}>
            {confirmationMessage}
          </Typography>
        )}
      </Box>

      {/* Display Comments */}
      <Box mt={5}>
        <Typography variant="h6" gutterBottom sx={{ color: teal[800] }}>
          Comments:
        </Typography>
        <Grid container spacing={2}>
          {comments.length === 0 ? (
            <Typography>No comments yet.</Typography>
          ) : (
            comments.map((comment, idx) => (
              <Grid item xs={12} md={6} key={idx}>
                <Paper elevation={2} sx={{ p: 2, borderLeft: `4px solid ${teal[200]}` }}>
                  <Typography sx={{ color: teal[900] }}>{comment.commentContent}</Typography>
                  <Typography variant="body2" sx={{ color: teal[700] }}>- User {comment.commentUserID}</Typography>
                </Paper>
              </Grid>
            ))
          )}
        </Grid>
      </Box>
    </Box>
  );
};

export default MyPage;
