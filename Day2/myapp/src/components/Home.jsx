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
     axios.get('https://dummyjson.com/products')
      .then(
        (res)=>{
          setProducts(res.data.products)
        }
      )
      .catch(
        (err)=>{console.log(err)}
      )
    });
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
              key={products.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {product.id}
              </TableCell>
              <TableCell align="right">{product.title}
               
              </TableCell>
              <TableCell align="right">{product.rating}</TableCell>
              <TableCell align="right"><Button variant="contained" color="success">
               Edit
               </Button>

               
              </TableCell>
              <TableCell align="right"><Button variant="outlined" color="error">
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