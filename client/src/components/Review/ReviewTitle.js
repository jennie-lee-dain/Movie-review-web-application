import * as React from 'react';
//import all necessary libraries here, e.g., Material-UI Typography, as follows
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { teal } from '@mui/material/colors';

const ReviewTitle = ({ onChange }) => {

  //states declarations
  //constants and functions declarations

  return (
    <>
    
    <Typography color={teal[300]} variant="body2">
      Please give a title for your review:
    </Typography>
    <TextField sx={{ backgroundColor: 'white',
          m: 1,
          width: 500,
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
        }} align='left'
      id="review-title"
      label="Enter your review title"
      color='secondary'
      onChange={onChange}
    />

    </>
  );
}

export default ReviewTitle;
