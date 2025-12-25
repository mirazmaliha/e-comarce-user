import React from 'react';
import { LuFacebook } from "react-icons/lu";
import { FaInstagram } from "react-icons/fa6";
import { FiTwitter } from "react-icons/fi";
import { AiOutlineYoutube } from "react-icons/ai";

const Footer = () => {
    return (
       <div className='bg-white'>
         <div className='grid py-8 grid-cols-1 font-bold font-serif px-3 sm:px-20  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
            <div className="flex-1">
             <div>
                <h1>Z-FLEX</h1>
                <p className='my-4 text-gray-400 text-[11px] sm:text-[13px]'>Crafting exceptional luxury pieces for those who appreciate the finest details and uncompromising quality.</p>
             </div>
             <div>
                <ul className='flex text-gray-400 gap-3 sm:gap-5'>
                    <li className='hover:text-gray-600 transition-all duration-300'>
                      <LuFacebook />
                    </li>
                    <li className='hover:text-gray-600 transition-all duration-300'>
                       <FaInstagram />
                    </li>
                    <li className='hover:text-gray-600 transition-all duration-300'>
                       <FiTwitter />
                    </li>
                    <li className='hover:text-gray-600 transition-all duration-300'>
                       <AiOutlineYoutube />
                    </li>
                </ul>
             </div>
            </div>
            <div className="flex-1">
                 <h1>Shop</h1>
               <ul className='text-gray-400 mt-3 text-[11px] sm:text-[13px]'>
                <li className='my-1 inline hover:text-gray-600 hover:underline transition-all duration-200'>New Arrivals</li><br />
                <li className='my-1 inline hover:text-gray-600 hover:underline transition-all duration-200'>Best Sellers</li><br />
                <li className='my-1 inline hover:text-gray-600 hover:underline transition-all duration-200'>Accessories</li><br />
                <li className='my-1 inline hover:text-gray-600 hover:underline transition-all duration-200'>Apparel</li><br />
                <li className='my-1 inline hover:text-gray-600 hover:underline transition-all duration-200'>Footwear</li>
               </ul>
            </div>
            <div className="flex-1">
             <h1>Company</h1>
               <ul className='text-gray-400 mt-3 text-[11px] sm:text-[13px]'>
                <li className='my-1 inline hover:text-gray-600 hover:underline transition-all duration-200'>Our Story</li><br />
                <li className='my-1 inline hover:text-gray-600 hover:underline transition-all duration-200'>Craftsmanship</li><br />
                <li className='my-1 inline hover:text-gray-600 hover:underline transition-all duration-200'>Sustainability</li><br />
                <li className='my-1 inline hover:text-gray-600 hover:underline transition-all duration-200'>Press</li><br />
                <li className='my-1 inline hover:text-gray-600 hover:underline transition-all duration-200'>Careers</li>
               </ul>
            </div>
            <div className="flex-1">
                <h1>Customer Care</h1>
               <ul className='text-gray-400 mt-3 text-[11px] sm:text-[13px]'>
                <li className='my-1 inline hover:text-gray-600 hover:underline transition-all duration-200'>Contact Us</li><br />
                <li className='my-1 inline hover:text-gray-600 hover:underline transition-all duration-200'>Shipping & Returns</li><br />
                <li className='my-1 inline hover:text-gray-600 hover:underline transition-all duration-200'>Care Guide</li><br />
                <li className='my-1 inline hover:text-gray-600 hover:underline transition-all duration-200'>FAQs</li><br />
                <li className='my-1 inline hover:text-gray-600 hover:underline transition-all duration-200'>Privacy Policy</li>
               </ul>
            </div>
        </div>
        <div>
         <p className='w-full text-center text-gray-500 text-[11px] font-bold sm:text-[15px] py-5'>© 2025 Z-FLEX. All rights reserved.</p>
        </div>
       </div>
    );
};

export default Footer;