import React from 'react';
import SmallDeviceDashbord from './Dashbord/SmallDeviceDashbord';
import { Link, Outlet } from 'react-router-dom';
import { BsBox } from "react-icons/bs";
import { MdAddShoppingCart } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";
import LargeDeviceDashbord from './Dashbord/LargeDeviceDashbord';

const Admin = () => {
    return (
        <div className='w-full'>
            <div className='sm:hidden'>
                <div className='bg-slate-600  '>
                <h1 className='text-center py-5 text-white font-bold'>Z-FOREX <span className='text-yellow-400'>ADMIN</span></h1>
                <ul className='text-white grid grid-cols-2 font-bold text-center'>
                    <li ><Link to='/admin' className='ms-3 flex items-center gap-3'><BsBox  />Dashbord</Link></li>
                    <li ><Link to='addproducts' className='ms-3 flex items-center gap-3'><MdAddShoppingCart />Add Products</Link></li>
                </ul>
            </div>
            <div className='py-4'>
                <Outlet/>
            </div>
            </div>
            {/*large divaice */}
            <div className=''>
               <div className='hidden sm:flex'>
                  <div className=' bg-slate-800 min-h-screen lg:w-[250px] md:w-[200px] sm:w-[190px]'>
                     <h1 className='text-center py-5 text-white font-bold'>Z-FOREX <span className='text-yellow-400'>ADMIN</span></h1>
                     <div>
                        <ul className='text-white font-bold'>
                            <li className='hover:bg-slate-600 rounded-md    py-3 transition-all text-gray-400 hover:text-white duration-200'>
                                <Link to='/admin' className='ms-3 flex items-center gap-3'><BsBox  />Dashbord</Link>
                            </li>
                            <li className='hover:bg-slate-600 rounded-md  py-3 transition-all text-gray-400 hover:text-white duration-200'><Link to='addproducts' className='ms-3 flex items-center gap-3'><MdAddShoppingCart />Add Products</Link></li>
                            <li className='hover:bg-slate-600 rounded-md  py-3 transition-all text-gray-400 hover:text-white duration-200'><Link className='ms-3 flex items-center gap-3'><IoSettingsOutline />Settings</Link></li>
                        </ul>
                     </div>
                  </div>
                  <div className=' bg-white py-8  w-full'>
                     <Outlet/>
                  </div>
               </div>
            </div>
        </div>
    );
};

export default Admin;