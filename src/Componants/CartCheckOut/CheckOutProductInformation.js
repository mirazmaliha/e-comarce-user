import React, { useContext } from 'react';
import { ImCancelCircle } from "react-icons/im";
import { Cart } from '../UseContext/UseContext';

const CheckOutProductInformation = ({products}) => {
    const pd = products;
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
       }).catch(err => {
        console.log(err);
       })
    }
    return (
        <div className='flex my-2 gap-4'>
            <div className='w-24'>
                <img className='w-full rounded-lg shadow-md' src={pd.img} alt="err" />

            </div>
            <div>
                <p>{pd.name}</p>
            </div>
            <div className='flex text-gray-500 font-bold font-serif justify-between w-full'>
                <p className='font-bold text-green-400'>${pd.totalPrice}</p>
                <small>Quantity z: {pd.quantity}</small>
                <div className='flex items-center h-full justify-center'><ImCancelCircle onClick={()=>handleCartItemDelete(products)} className='text-red-500 font-bold cursor-pointer' /></div>
            </div>
        </div>
    );
};

export default CheckOutProductInformation;