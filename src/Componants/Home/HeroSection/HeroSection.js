import React from 'react';
import herobg from '../../../image/herobg.webp';
import HeroChaild from './HeroChaild';

const HeroSection = () => {
    return (
        <div className='bg-cover flex justify-center sm:justify-start items-center h-auto py-36 md:py-80 bg-center' style={{backgroundImage:`url(${herobg})`}}>
            
                <HeroChaild/>
        </div>
    );
};

export default HeroSection;