import * as React from 'react';
//import all necessary libraries here, e.g., Material-UI Typography, as follows
import Typography from '@mui/material/Typography';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import { teal, green, red } from '@mui/material/colors';

const ReviewRating = ({ onChange }) => {

  //states declarations
  //constants and functions declarations

  return (
    <>
    
    <Typography color={teal[300]} variant="body2">
      Please select a rating for your selected movie:
    </Typography>
    <FormControl>
      <FormLabel sx={{ 
        '&.Mui-focused': {
          color: teal[300], 
        }
      }}
      >
        Movie Rating (1 - 5)</FormLabel>
      <RadioGroup
        id="review-rating"
        row
        aria-labelledby="movie-rating"
        name="movie-rating-radio-group"
      >

        <FormControlLabel value="1" 
          control={<Radio 
            sx={{
            color: red[300],
            '&.Mui-checked': {
              color: teal[300],
            },
            }}
          />} 
          label="1" 
          onChange={onChange}
        />
        <FormControlLabel value="2" 
          control={<Radio 
            sx={{
            '&.Mui-checked': {
              color: teal[300],
            },
            }}
          />} 
          label="2" 
          onChange={onChange}
        />
        <FormControlLabel value="3" 
          control={<Radio 
            sx={{
            '&.Mui-checked': {
              color: teal[300],
            },
            }}
          />} 
          label="3" 
          onChange={onChange}
        />
        <FormControlLabel value="4" 
          control={<Radio 
            sx={{
            '&.Mui-checked': {
              color: teal[300],
            },
            }}
          />} 
          label="4" 
          onChange={onChange}
        />
        <FormControlLabel value="5" 
          control={<Radio 
            sx={{
            color: green[300],
            '&.Mui-checked': {
              color: teal[300],
            },
            }}
          />} 
          label="5" 
          onChange={onChange}
        />
        
      </RadioGroup>
    </FormControl>

    </>
  );
}

export default ReviewRating;
