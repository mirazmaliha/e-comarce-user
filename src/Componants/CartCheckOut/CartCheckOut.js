import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cart, CheckOutProductId, LogInUser } from '../UseContext/UseContext';
import CheckOutProductInformation from './CheckOutProductInformation';

const CartCheckOut = () => {
    const [cart, setCart] = useContext(Cart);
    const pd = cart;
    const pdPrice = cart.reduce((prev, item)=> prev + item.totalPrice, 0);
    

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
      fetch("https://e-comarce-jdk7.onrender.com/deleteCartProductAfterCartCheckout", {
         method: 'DELETE', 
      headers: {
        'Content-Type': 'application/json' 
      },
      body: JSON.stringify({logInEmail})
      }).then(res => res.json())
      .then(data => {
        console.log(data);
      }).catch(err => {
        console.log(err)
      })
    }

    return (
        <div>{ cart.length ? 
            <div className='grid font-mono h-screen py-8 bg-slate-50 px-2 sm:px-10 grid-cols-1 sm:grid-cols-2'>
            <div className='flex-1 h-fit px-4 py-5 shadow-md rounded-lg bg-white'>
                <div>
                    <h1 className='font-bold font-serif my-3'>Shipping Information</h1>
                </div>
               <form action="">
                 <div className='flex gap-3'>
                    <input onChange={(e)=> SetFirstName(e.target.value)} className='w-full border-[1px] border-gray-400 focus:border-[2px] focus:border-blue-300 rounded-lg outline-none px-4 py-2' required type="text" placeholder='Your First Name' name="" id="" />
                    <input onChange={(e)=> setLastName(e.target.value)} className='w-full border-[1px] border-gray-400 focus:border-[2px] focus:border-blue-300 rounded-lg outline-none px-4 py-2' required type="text" placeholder='Your Last Name' name="" id="" />
                 </div>
                 <input onChange={(e)=> setEmail(e.target.value)} value={logInEmail} className='w-full mt-5 border-[1px] border-gray-400 focus:border-[2px] focus:border-blue-300 rounded-lg outline-none px-4 py-2' required type="text" placeholder='Your Email Address' name="" id="" />
                  <input onChange={(e)=> SetPhoneNumber(e.target.value)} className='w-full mt-5 border-[1px] border-gray-400 focus:border-[2px] focus:border-blue-300 rounded-lg outline-none px-4 py-2' required type="text" placeholder='Your Phone Number' name="" id="" />
                  <small className='font-thin text-gray-400'>For Delivary Qustion Only</small>
                   <input onChange={(e)=> setAddress(e.target.value)} className='w-full mt-5 border-[1px] border-gray-400 focus:border-[2px] focus:border-blue-300 rounded-lg outline-none px-4 py-2' required type="text" placeholder='Your Home Address' name="" id="" />
                    <input onChange={(e)=> setCity(e.target.value)} className='w-full mt-5 border-[1px] border-gray-400 focus:border-[2px] focus:border-blue-300 rounded-lg outline-none px-4 py-2' required type="text" placeholder='Your City' name="" id="" />
                  <div>
                    <button onClick={handleCheckOut} className='w-full px-5 py-2 bg-blue-400 my-5 font-bold text-white rounded-lg shadow-md hover:bg-blue-500 transition-all duration-300'>Check Out</button>
                  </div>
               </form>
            </div>
            <div className='flex-1 mt-5 sm:mt-0 sm:px-8'>
               <div className='bg-white px-2 shadow-md rounded-lg  sm:px-4 py-8'>
           <div>
            {
                cart.map(pd => <CheckOutProductInformation key={pd._id} products={pd} />)
            }
           </div>
        <hr className='my-5 border-gray-400' />
        <div className='font-mono font-bold text-gray-400'>
            <div>
           <p> SubTotal : ${pdPrice}</p>
        </div>
                <hr className='my-5 border-gray-400' />
        <div>
            <p className='text-gray-800'>ToTal : {pdPrice}$</p>
        </div>
        </div>
        </div>
            </div>
        </div> : <div className='h-screen sm:gap-5 font-bold flex justify-center bg-slate-50 items-center'>
            <p className='text-[12px]'>Your cart Summary Is <span className='text-red-500'>Empty</span> </p>
            <Link to='/' className='text-green-400 px-2 py-1 bg-white border-2 sm:py-2 hover:bg-green-400 hover:text-white hover:border-green-400 transition-all duration-300 hover:shadow-lg border-gray-500 rounded-full'>Continue To Shop</Link>
            </div>}
        </div>
    );
};

export default CartCheckOut;