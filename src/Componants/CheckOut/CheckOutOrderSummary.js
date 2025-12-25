import React, { useContext, useState } from 'react';
import { FaPlus } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa6";
import { ImCancelCircle } from "react-icons/im";
import { CheckOutProductId } from '../UseContext/UseContext';

const CheckOutOrderSummary = ({pd}) => {
    const [id, setId] = useContext(CheckOutProductId);

    const [quantity, setQuantity] = useState(1);
    const handleMinasQuantity = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1)
        }
    }
    const handleCancel  = ()=> {
        setId("");
        localStorage.removeItem('CheckOutProductId')
    }

    return (
        <div className='bg-white px-2 shadow-md rounded-lg  sm:px-4 py-8'>
            <div className='flex  gap-4'>
            <div className='w-24'>
                <img className='w-full rounded-lg shadow-md' src={pd.img} alt="" />

            </div>
            <div>
                <p>{pd.name}</p>
                <div >
                    <p className='sm:text-[12px] font-bold my-2'>Quantity</p>
                    <div className='flex justify-center items-center bg-white w-36 sm:w-44 border-2 rounded-full py-1 gap-3 sm:gap-8 font-bold'>
                        <FaMinus onClick={() => handleMinasQuantity()} className='cursor-pointer' /> <p>{quantity}</p> <FaPlus onClick={() => setQuantity(quantity + 1)} className='cursor-pointer' />
                    </div>
                </div>
            </div>
            <div>
                <p className='font-bold text-green-400'>${pd.price}</p>
                <div className='flex items-center h-full justify-center'><ImCancelCircle onClick={handleCancel} className='text-red-500 font-bold cursor-pointer' /></div>
            </div>
        </div>
        <hr className='my-5 border-gray-400' />
        <div className='font-mono font-bold text-gray-400'>
            <div>
           <p> SubTotal : ${pd.price * quantity}</p>
           <p>Delivary Charge : &{Math.floor(pd.price /20)}</p>
        </div>
                <hr className='my-5 border-gray-400' />
        <div>
            <p className='text-gray-800'>ToTal : ${Math.floor((pd.price * quantity) + (pd.price / 20))}</p>
        </div>
        </div>
        </div>
    );
};

export default CheckOutOrderSummary;