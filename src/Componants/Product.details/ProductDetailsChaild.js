import React, { useRef, useState } from 'react';
import { Link} from 'react-router-dom';
import { GoArrowRight } from "react-icons/go";

const ProductDetailsChaild = ({products}) => {
    const [id, setId] = useState("");
    const handleProductId = (pd)=> {
       setId(pd.id)
    }
    return (
        <div>
            <Link onClick={()=>handleProductId()} to={`/productdetails/${products.id}`}>
      <div className='w-[90%] mx-auto border-[1px] py-3 px-3 shadow-sm'>
                      <div className='overflow-hidden'>
                      <img className='w-full shadow-md h-full  object-cover transform transition duration-500 hover:scale-110' src={products.img} alt="" />
                  </div>
                  <div className='font-bold text-slate-600 font-mono'>
                      <h3>{products.name}</h3>
                      <h4 className='text-green-400'>&{products.price}</h4>
                  </div>
                  <div className='flex flex-col'>
                          <p className='font-bold flex items-center underline font-serif text-[10px] text-purple-500 sm:text-[15px]'>Click Here To Details <GoArrowRight /></p>
                  </div>
                  </div>
                  </Link>
        </div>
    );
};

export default ProductDetailsChaild;