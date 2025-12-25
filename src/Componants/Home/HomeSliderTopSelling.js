import React from 'react';
import testPhoto from '../../image/herobg.webp';
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Home from './Home';
import HomeSliderTopSellingChaild from './HomeSliderTopSellingChaild';

const products = [
    {name:'Premium T-Shirt', des:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, minus.', img:'https://shabbd.com/public/storage/images/products/product_1763501335_5151.jpg', price:450, id:1},
    {name:'Premium T-Shirt', des:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, minus.', img:'https://shabbd.com/public/storage/images/product_thumbnail_img/thumbnail_1763120518_6777.jpg', price:450, id:2},
    {name:'Premium T-Shirt', des:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, minus.', img:'https://shabbd.com/public/storage/images/product_thumbnail_img/thumbnail_1763112447_4509.jpg', price:450, id:3},
    {name:'Premium T-Shirt', des:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, minus.', img:'https://shabbd.com/public/storage/images/product_thumbnail_img/thumbnail_1763401157_6884.jpg', price:450, id:4},
    {name:'Premium T-Shirt', des:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, minus.', img:'https://shabbd.com/public/storage/images/product_thumbnail_img/thumbnail_1763401776_1700.jpg', price:450, id:5},
    {name:'Premium T-Shirt', des:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, minus.', img:'https://shabbd.com/public/storage/images/product_thumbnail_img/thumbnail_1763401254_5129.jpg', price:450, id:6},
]


const HomeSliderTopSelling = ({ deviceType }) => {

  const responsive = {
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 5,
      slidesToSlide: 1
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2,
      slidesToSlide: 1
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
      slidesToSlide: 1
    }
  };

  return (
    <div className='my-8 px-3'>
      <h1 className='text-[18px] font-bold font-mono'>Top Selling Collection</h1>
      <Carousel
      swipeable={false}
      draggable={false}
      showDots={true}
      responsive={responsive}
      ssr={true}
      infinite={true}
      autoPlay={deviceType !== "mobile"}
      autoPlaySpeed={2000}
      keyBoardControl={true}
      customTransition="all .5"
      transitionDuration={500}
      containerClass="carousel-container"
      removeArrowOnDeviceType={["tablet", "mobile"]}
      deviceType={deviceType}
      dotListClass="custom-dot-list-style"
      itemClass="carousel-item-padding-40-px"
    >
      {
       products.map(pd => <HomeSliderTopSellingChaild products={pd}/>)
      }
    </Carousel>
    </div>
  );
};

export default HomeSliderTopSelling;