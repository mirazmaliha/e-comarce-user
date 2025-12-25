import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom';
import { GoArrowRight } from "react-icons/go";
import { CheckOutProductId } from '../UseContext/UseContext';

function CollectionChaild({products}) {
    const navigate = useNavigate();
    const [id, setId] = useContext(CheckOutProductId);
    const handleProductId = (pd)=> {
       setId(pd.id)
       localStorage.setItem('CheckOutProductId', pd.id)
       navigate(`/productdetails/${products.id}`)
    }
  return (
            <div onClick={()=>handleProductId(products)}  className=' flex-1 bg-white shadow-sm border-[1px] border-gray-200 px-1 py-3  my-3'>
                <div className='w-[90%] mx-auto'>
                    <div className='overflow-hidden'>
                    <img className='w-full shadow-md h-full  object-cover transform transition duration-500 hover:scale-110' src={products.img} alt="" />
                </div>
                <div className='font-bold text-slate-600 font-mono'>
                    <h3>{products.name}</h3>
                    <h4 className='text-green-400'>&{products.price}</h4>
                </div>
                <div>
                    <p  className='font-bold flex items-center underline font-serif text-[10px] text-purple-500 sm:text-[15px]'>Click Here To Details <GoArrowRight /></p>
                </div>
                </div>
            </div>
  )
}

export default CollectionChaild