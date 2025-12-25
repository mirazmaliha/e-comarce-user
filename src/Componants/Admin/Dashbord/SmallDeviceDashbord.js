import React from 'react';
import ResentOrders from '../ResentOrders/ResentOrders';

const SmallDeviceDashbord = () => {
    return (
        <div className=''>
            <div className='grid  grid-cols-2 gap-8 '>
              <div className="flex-1 py-7 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 hover:translate-y-[-4px] shadow-red-500  bg-red-500 font-bold text-white text-center">
                 <h2>Order</h2>
                 <p>{250}</p>
              </div>
              <div className="flex-1 py-7 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 hover:translate-y-[-4px] shadow-pink-500  bg-pink-500 font-bold text-white text-center">
                <h2>Revenue</h2>
                <p>${1450}</p>
              </div>
            </div>
            <div className='mt-10'>
                <h1 className='text-bold text-2xl '>Resent Orders</h1>
                <ResentOrders/>
            </div>
        </div>
    );
};

export default SmallDeviceDashbord;