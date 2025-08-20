import * as React from 'react';
//import all necessary libraries here, e.g., Material-UI Typography, as follows
import Typography from '@mui/material/Typography';
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import { teal } from '@mui/material/colors';

const MovieSelection = ({ onChange, movies }) => {

  //states declarations
  //constants and functions declarations
  return (
    <>
    
    <Typography color={teal[300]} variant="body2">
      Please select a movie to review:
    </Typography>
    <FormControl sx={{ m: 1, width: 500, 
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
        }} align='left'>
      <InputLabel color='secondary'>Select a movie</InputLabel>
      <Select
        id="movie-select"
        label="Select a movie"
        onChange={onChange}
        sx={{ backgroundColor: 'white'}}
      >
      {movies.map((movie) => {
        return (
          <MenuItem key={movie.movieID} value={movie}>
            {movie.movieName}
          </MenuItem>
        );
      })}
      </Select>
    </FormControl>
    

    </>
  );
}

export default MovieSelection;
