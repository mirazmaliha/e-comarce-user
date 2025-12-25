import React, { useContext, useEffect } from 'react';
import { ImCancelCircle } from "react-icons/im";
import { Cart } from '../UseContext/UseContext';

const CartProductInfo = ({products}) => {
    const [cart, setCart] = useContext(Cart);
    const handleCartItemDelete = (product)=> {
       fetch('https://e-comarce-jdk7.onrender.com/deletecart', {
        method:'DELETE',
         headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({id:product._id})
       }).then(res => res.json())
       .then(data => {
        if(data){
            const filter = cart.filter(p => p._id !== product._id);
            setCart(filter);
        }
       })
    }
    return (
        <div className='sm:my-4 my-2 font-bold border-b-2 py-3 text-gray-500 flex justify-between  sm:gap-4'>
            <div className='flex sm:gap-4 gap-2'>
                <div className='w-32'>
                <img className='w-full shadow-md rounded-md' src={products.img} alt="" />
            </div>
            <div>
                <p>{products.name}</p>
                <small className='text-[10px] sm:text-[14px]'>{products.des}</small>
                <p className='text-green-400'>${products.price}</p>
            </div>
            </div>
            <div className='flex content-between'>
                 <ImCancelCircle onClick={()=>handleCartItemDelete(products)} className='text-red-500 cursor-pointer'/>
            </div>
        </div>
    );
};

export default CartProductInfo;