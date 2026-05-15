import React, { useState, useEffect } from 'react'
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import axios from 'axios';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

const Home = () => {
  const[products,setProducts]=useState([]);
    //  products=
    //     [
    //      {pId:"PR101",
    //      pName:"Apple",
    //      rating:3
    //      },
    //     {
    //      pId:"PR102",
    //      pName:"orange",
    //      rating:4
    //     },
    //     {
    //      pId:"PR103",
    //      pName:"grapes",
    //      rating:3
    //     }
    //  ]
    useEffect(()=>{
     axios.get('http://localhost:3000/products')
      .then(
        (res)=>{
          setProducts(res.data)
        }
      )
      .catch(
        (err)=>{console.log(err)}
      )
    });
    //function to call backend API for deletion
    let deleteUser=(id)=>{
      axios.delete('http://localhost:3000/productremoval/'+id).then((res)=>
          window.location.reload(),
      //to reload the current page
      ).catch((error)=>{
          console.log(error)
      })
    } 
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell align="right">Product Name</TableCell>
            <TableCell align="right">Rating&nbsp;</TableCell>
         </TableRow>
        </TableHead>
        <TableBody>
          {products.map((product) => (
            <TableRow
              key={product.productId}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {product.productId}
              </TableCell>
              <TableCell align="right">{product.productName}</TableCell>
              <TableCell align="right">{product.rating}</TableCell>
                <TableCell align="right"><Button variant="contained" onClick={()=>{
                deleteUser(row._id)
              }} color="error" >
  Delete
</Button></TableCell>

            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default Home