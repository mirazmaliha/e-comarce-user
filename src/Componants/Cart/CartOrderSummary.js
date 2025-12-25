import React, { useContext, useEffect } from 'react';
import { Cart } from '../UseContext/UseContext';
import { Link } from 'react-router-dom';

const CartOrderSummary = () => {
    const [cart, setCart] = useContext(Cart);
    const total = cart.reduce((acc, item) => acc + item.price, 0)
    return (
        <div className='bg-white text-[12px] sm:text-[15px] font-serif font-bold text-gray-500 px-6 py-5 rounded-lg shadow-md sm:max-w-[50%] w-full'>
            <div>
                <p>SubTotal : ${total}</p>
                <p className='my-4'>Delivary Charge : {Math.floor(total / 20)}</p>
                <hr className='border-[1px]' />
            </div>
            <div className='my-4'>
                <p>Total : {total + (Math.floor(total / 20))}</p>
            </div>
            <div>
                <Link to='cartcheckout'>
                <button className='text-center shadow-md transition-all duration-300 hover:shadow-lg hover:bg-black text-white bg-slate-700 w-full py-2'>Continue To CheckOut</button>
                </Link>
            </div>
        </div>
    );
};

export default CartOrderSummary;