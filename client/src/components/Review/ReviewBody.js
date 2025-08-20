import * as React from 'react';
//import all necessary libraries here, e.g., Material-UI Typography, as follows
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { teal } from '@mui/material/colors';

const ReviewBody = ({ onChange }) => {

  //states declarations
  //constants and functions declarations

  return (
    <>
    
    <Typography color={teal[300]} variant="body2">
      Please write your review below:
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
      id="review-body"
      label="Enter your review (up to 200 characters long)"
      multiline
      rows={4}
      inputProps={{ maxLength: 200 }}
      onChange={onChange}
      
    />

    </>
  );
}

export default ReviewBody;
