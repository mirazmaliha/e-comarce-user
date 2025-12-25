import React, { useContext } from 'react';
import {Cart} from '../UseContext/UseContext';
import CartProductInfo from './CartProductInfo';
import CartOrderSummary from './CartOrderSummary';
import { Link } from 'react-router-dom';

const Carts = () => {
    const [cart, setCart] = useContext(Cart);
    return (
        <div>
           {cart.length ? <div className='grid px-3 sm:px-8 bg-slate-50  min-h-screen grid-cols-1 md:grid-cols-2'>
            <div className='flex-1'>
               {
                cart.map(pd => <CartProductInfo key={pd._id} products={pd}/>)
               }
            </div>
            <div className='flex-1 flex  justify-center h-fit'>
              <CartOrderSummary/>
            </div>
        </div> : <div className='h-screen bg-slate-50 sm:gap-5 font-bold flex justify-center items-center'>
            <p className='text-[12px]'>Your cart Summary Is <span className='text-red-500'>Empty</span> </p>
            <Link to='/' className='text-green-400 px-2 py-1 bg-white border-2 sm:py-2 hover:bg-green-400 hover:text-white hover:border-green-400 transition-all duration-300 hover:shadow-lg border-gray-500 rounded-full'>Continue To Shop</Link>
            </div>}
        </div>
    );
};

export default Carts;