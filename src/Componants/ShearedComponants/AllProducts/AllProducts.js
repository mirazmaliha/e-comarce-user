import React from 'react';
import AllProductsChaild from './AllProductsChaild';
import Data from '../../FakeData.json';
import { Link } from 'react-router-dom';

//const products = [
    //{name:'Premium T-Shirt', des:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, minus.', img:'https://shabbd.com/public/storage/images/products/product_1763501335_5151.jpg', price:450, id:1},
    //{name:'Premium T-Shirt', des:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, minus.', img:'https://shabbd.com/public/storage/images/product_thumbnail_img/thumbnail_1763120518_6777.jpg', price:450, id:2},
    //{name:'Premium T-Shirt', des:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, minus.', img:'https://shabbd.com/public/storage/images/product_thumbnail_img/thumbnail_1763112447_4509.jpg', price:450, id:3},
    //{name:'Premium T-Shirt', des:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, minus.', img:'https://shabbd.com/public/storage/images/product_thumbnail_img/thumbnail_1763401157_6884.jpg', price:450, id:4},
    //{name:'Premium T-Shirt', des:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, minus.', img:'https://shabbd.com/public/storage/images/product_thumbnail_img/thumbnail_1763401776_1700.jpg', price:450, id:5},
    //{name:'Premium T-Shirt', des:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, minus.', img:'https://shabbd.com/public/storage/images/product_thumbnail_img/thumbnail_1763401254_5129.jpg', price:450, id:6},
//]

const AllProducts = () => {
    const products = Data;
    const fourProducts = products.slice(0, 6);
    return (
       <div className='px-3 py-7 bg-slate-100'>
        <h1 className='sm:text-2xl  font-bold font-mono'>All Collection</h1>

         <div className='grid  grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-5'>
            {
                fourProducts.map(pd => <AllProductsChaild key={pd.id} products={pd} />)
            }
        </div>
        <div className='w-full flex justify-center'>
            <Link to='/collection' className='border-2 border-black px-4 sm:py-2 py-1 hover:bg-black hover:text-white font-bold transition-all duration-300 my-3 active:px-3 text-[10px] sm:text-[15px]  shadow-md rounded-lg'>View All Products</Link>
        </div>
       </div>
    );
};

export default AllProducts;