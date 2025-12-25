import React, { useContext, useEffect, useState } from 'react';
import CheckOutOrderSummary from './CheckOutOrderSummary';
import Data from '../FakeData.json';
import { CheckOutProductId, LogInUser } from '../UseContext/UseContext';
import { Link } from 'react-router-dom';

const CheckOut = () => {
  const [loginUser, setLoginUser] = useContext(LogInUser);
  const logInEmail = loginUser.email;
  const uid = loginUser.uid;
  console.log('uid', uid);
  const [firstName, SetFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [phoneNumber, SetPhoneNumber] = useState("");
      
  const checkOutData = {
    firstName:firstName,
    lastName:lastName,
    email:email,
    address:address,
    city:city,
    phoneNumber:phoneNumber,
    uid:uid
  }
    const products = Data;
    const [id, setId] = useContext(CheckOutProductId);
    const [pd, setPd] = useState([]);
    console.log("pd", pd)
    useEffect(()=> {
    const ids = localStorage.getItem('CheckOutProductId');
    console.log('ids', ids)

    const product = products.filter(pd => pd.id.toString() === ids?.toString());
      setPd(product)
    }, [id])
    const handleCheckOut = (e)=> {
      e.preventDefault();
      const dataSent = {...checkOutData, email:logInEmail}
      fetch('https://e-comarce-jdk7.onrender.com/checkout', {
        method:'POST',
          headers: {
          'Content-Type': 'application/json; charset=UTF-8',
        },
        body: JSON.stringify({dataSent, pd}),
      }).then(res => res.json())
      .then(result => {
        console.log(result);
        alert("checkout success")
      }).catch(err => {
        console.log(err)
      })
    }
    return (
        <div>
            {pd.length ? <div className='grid font-mono h-screen py-8 bg-slate-50 px-2 sm:px-10 grid-cols-1 sm:grid-cols-2'>
            <div className='flex-1 h-fit px-4 py-5 shadow-md rounded-lg bg-white'>
                <div>
                    <h1 className='font-bold font-serif my-3'>Shipping Information</h1>
                </div>
               <form action="">
                 <div className='flex gap-3'>
                    <input className='w-full border-[1px] border-gray-400 focus:border-[2px] focus:border-blue-300 rounded-lg outline-none px-4 py-2' required type="text" onChange={(e)=> SetFirstName(e.target.value)} placeholder='Your First Name' name="" id="" />
                    <input className='w-full border-[1px] border-gray-400 focus:border-[2px] focus:border-blue-300 rounded-lg outline-none px-4 py-2' required type="text" onChange={(e)=> setLastName(e.target.value)} placeholder='Your Last Name' name="" id="" />
                 </div>
                 <input className='w-full mt-5 border-[1px] border-gray-400 focus:border-[2px] focus:border-blue-300 rounded-lg outline-none px-4 py-2' onChange={(e)=> setEmail(e.target.value)} required type="text" placeholder='Your Email Address' value={logInEmail} name="" id="" />
                  <input className='w-full mt-5 border-[1px] border-gray-400 focus:border-[2px] focus:border-blue-300 rounded-lg outline-none px-4 py-2' required type="text" placeholder='Your Phone Number' onChange={(e)=> SetPhoneNumber(e.target.value)} name="" id="" />
                  <small className='font-thin text-gray-400'>For Delivary Qustion Only</small>
                   <input className='w-full mt-5 border-[1px] border-gray-400 focus:border-[2px] focus:border-blue-300 rounded-lg outline-none px-4 py-2' required type="text" placeholder='Your Home Address' onChange={(e)=> setAddress(e.target.value)} name="" id="" />
                    <input className='w-full mt-5 border-[1px] border-gray-400 focus:border-[2px] focus:border-blue-300 rounded-lg outline-none px-4 py-2' required type="text" onChange={(e)=> setCity(e.target.value)} placeholder='Your City' name="" id="" />
                  <div>
                    <button onClick={handleCheckOut} className='w-full px-5 py-2 bg-blue-400 my-5 font-bold text-white rounded-lg shadow-md hover:bg-blue-500 transition-all duration-300'>Check Out</button>
                  </div>
               </form>
            </div>
            <div className='flex-1 mt-5 sm:mt-0 sm:px-8'>
               {
                pd.map(pd => <CheckOutOrderSummary key={pd.id} pd={pd}/>)
               }
            </div>
        </div> : <div className='h-screen sm:gap-5 font-bold flex justify-center items-center'>
            <p className='text-[12px]'>Your cart Summary Is <span className='text-red-500'>Empty</span> </p>
            <Link to='/' className='text-green-400 px-2 py-1 bg-white border-2 sm:py-2 hover:bg-green-400 hover:text-white hover:border-green-400 transition-all duration-300 hover:shadow-lg border-gray-500 rounded-full'>Continue To Shop</Link>
            </div>}
        </div>
    );
};

export default CheckOut;