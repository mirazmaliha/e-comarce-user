import React from 'react';

const VewOrdersChaild = ({order}) => {
    return (
        <div className='flex-1  shadow-green-300 bg-white/25  font-mono text-white'>
            <div className='px-3 py-3 '>
                <div className='flex gap-3 justify-between items-center'>
                <div className='w-[20%]'>
                    <img className='w-full' src={order.productImg} alt="" />
                </div>
                 <div>
                    <p className='text-green-500 font-bold'>{order.productName}</p>
                <p>{order.productDes}</p>
                 </div>
                <p>{order.productPrice}</p>
            </div>
            <div>
                <p>Location:{order.address}</p>
                <p>City:{order.city}</p>
                <p>Phone:{order.phoneNumber}</p>
            </div>
            </div>
        </div>
    );
};

export default VewOrdersChaild;