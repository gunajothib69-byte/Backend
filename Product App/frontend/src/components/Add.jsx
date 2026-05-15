import React, { useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
const Add = () => {
  const [form,SetForm]=useState({
    productId:"",
    productName:"",
    rating:0
  });
  let Navigate=useNavigate()
  let updateValue=(e)=>{
    SetForm({...form,[e.target.name]:e.target.value})
  }
  let SubmitInfo=()=>{
    axios.post('http://localhost:3000/newproduct',form)
    .then((res)=>{
      alert("product added")
      navigate('/')
    })
    .catch((err)=>{
console.log(err)
    })
  }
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
          label="ProductID"
          name="productId"
          value={form.productId}
          onChange={updateValue}
        />
        </div>
        <div>
        <TextField
          required
          id="outlined-required"
          label="ProductName"
          name="productName"
          value={form.productName}
          onChange={updateValue}
        />
        </div>
        <div>
        <TextField
          required
          id="outlined-required"
          label="Rating"
          name="rating"
          value={form.rating}
          onChange={updateValue}
        />
        </div>
        <Button variant="contained" color="success" onClick={SubmitInfo}>
  Submit
</Button>
        </Box>
  )
}

export default Add