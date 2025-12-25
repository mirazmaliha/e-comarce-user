import React, { useContext, useEffect } from 'react';
import { checkoutContext } from '../../../UseContext/UseContext';
import VewOrdersChaild from './VewOrdersChaild';

const VewOrders = () => {
     const [checkout, setCheckout] = useContext(checkoutContext);
     console.log('vew orders', checkout);
    
          useEffect(()=> {
    fetch(`https://e-comarce-jdk7.onrender.com/checkoutproducts?email=${sessionStorage.getItem('email')}`)
    .then(res => res.json())
    .then(data => {
      setCheckout(data)
    })
    .catch(err => {
      console.log(err)
    })
  }, [sessionStorage.getItem('email')])
    return (
        <div className='min-h-screen bg-slate-700'>
          <div className='grid px-3 py-3  grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
          {
            checkout.map(order => order.order.map(order => <VewOrdersChaild order={order} />))
          }
        </div>
        </div>
    );
};

export default VewOrders;