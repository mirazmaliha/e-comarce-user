import React from 'react';
import { Link } from 'react-router-dom';

const HeroChaild = () => {
    return (
        <div className='bg-slate-100/40 mx-8 ms-7 text-white font-bold  max-w-[600px]'>
           <div className='py-8 px-4'>
            <h1 className='font-serif text-start mx-6 text-4xl'>The Autumn <br />Collection</h1>
             <p className='my-8 text-[15px] sm:text-[18px] text-slate-100'>Discover our curated selection of timeless pieces crafted with exceptional materials and unparalleled attention to detail.</p>
             <div>
                <Link to='/collection'>
                <button className='px-6 py-2  sm:px-8 sm:py-3 border-2 border-white hover:bg-white hover:text-black text-white font-bold transition-all duration-300 active:px-7'>COLLECTION</button>
                </Link>
             </div>
           </div>
        </div>
    );
};

export default HeroChaild;