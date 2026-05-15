import React from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
const Add = () => {
  return (
<Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <div>
        <TextField
          required
          id="outlined-required"
          label="Product ID"
        />
        </div>
        <div>
        <TextField
          required
          id="outlined-required"
          label="Product Name"
        />
        </div>
        <div>
        <TextField
          required
          id="outlined-required"
          label="Rating"
        />
        </div>
        <Button variant="contained" color="success">
  Submit
</Button>
        </Box>
  )
}

export default Add