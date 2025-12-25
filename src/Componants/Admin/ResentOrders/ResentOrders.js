import React, {  useEffect, useState } from 'react';
import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import { IoEyeOutline } from "react-icons/io5";
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Link } from 'react-router-dom';

const ResentOrders = () => {
  const [productEmail, setProductEmail] = useState("");
  console.log(productEmail)
  
 

  const handleEmailCollect = (email)=> {
   setProductEmail(email)
   sessionStorage.setItem('email', email)
  }

  const [checkoutUser, setCheckoutUser] = useState([]);

    useEffect(()=> {
     fetch('https://e-comarce-jdk7.onrender.com/checkoutuser')
     .then(res => res.json())
     .then(data => {
        console.log('checkout user', data)
        setCheckoutUser(data)
     })
     .catch(err => {
        console.log(err)
     })
    }, []);



    const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 13,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

    return (
        <div className='px-2 py-2'>
          <TableContainer component={Paper}>
      <Table sx={{ minWidth: 200 }} aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell>name</StyledTableCell>
            <StyledTableCell  align="center">email</StyledTableCell>
            <StyledTableCell align='center'>
              Stutus
            </StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {checkoutUser?.map((or) => (
            <StyledTableRow key={or._id}>
              <StyledTableCell component="th" scope="row">
                {or.name}
              </StyledTableCell>
              <StyledTableCell align="center">{or.email}</StyledTableCell>
              <StyledTableCell align='center'>
                <div className='w-full flex justify-center'>
                   <Link to='veworders'>
                   <button onClick={()=> handleEmailCollect(or.email)} className=''><IoEyeOutline /></button>
                   </Link>
                 <button className='text-green-400 font-bold mx-4 hover:bg-slate-300 px-2 transition-all duration-150'>success </button>
                </div>
              </StyledTableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
        </div>
    );
};

export default ResentOrders;