import React, { useContext, useState } from 'react';
import { GoArrowRight } from "react-icons/go";
import { Link, useNavigate } from 'react-router-dom';
import { CheckOutProductId } from '../UseContext/UseContext';


const HomeSliderTopSellingChaild = ({products}) => {
    const [id, setId] = useContext(CheckOutProductId);
    console.log(id)
    const navigate = useNavigate();
    const handleProductId = (pd)=> {
       setId(pd.id)
       localStorage.setItem('CheckOutProductId', pd.id)
       navigate(`/productdetails/${pd.id}`)
    }
    return (
        
        <div className='w-full '>
            <div className='shadow-sm w-[95%] border-[1px] border-gray-200 px-3 py-3  my-3'>
                    <div  onClick={()=>handleProductId(products)}  className='w-[90%] mx-auto'>
                        <div className='overflow-hidden'>
                        <img className='w-full shadow-md h-full  object-cover transform transition duration-500 hover:scale-110' src={products.img} alt="" />
                    </div>
                    <div className='font-bold text-slate-600 font-mono'>
                        <h3>{products.name}</h3>
                        <p className='text-slate-400'>{products.des}</p>
                        <h4 className='text-green-400'>&{products.price}</h4>
                    </div>
                    <div className='flex flex-col'>
                         <p className='font-bold flex items-center underline font-serif text-[10px] text-purple-500 sm:text-[15px]'>Click Here To Details <GoArrowRight /></p>
                    </div>
                    </div>
                </div>
        </div>
        
    );
};

export default HomeSliderTopSellingChaild;