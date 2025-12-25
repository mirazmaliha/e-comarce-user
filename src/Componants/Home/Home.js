import React from 'react';
import HeroSection from './HeroSection/HeroSection';
import AllProducts from '../ShearedComponants/AllProducts/AllProducts';

import HomeSliderTopSelling from './HomeSliderTopSelling';

const Home = () => {
    return (
        <div>
            <HeroSection/>
            <HomeSliderTopSelling/>
            <AllProducts/>
        </div>
    );
};

export default Home;