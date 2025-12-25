import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { IoMenuSharp } from "react-icons/io5";
import { MdClose } from "react-icons/md";
import { IoCartSharp } from "react-icons/io5";
import noUserProfile from '../../../image/noUserProfile.jpg';
import { FaSearch } from "react-icons/fa";
import Badge from '@mui/material/Badge';
import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { AdminContext, Cart, LogInUser } from '../../UseContext/UseContext';
import { getAuth, signOut } from 'firebase/auth';
import { app } from '../../Firebase/FirebaseConfig';


const Navbar = () => {
  const [admin, setAdmin] = useContext(AdminContext);
  const [showMenu, setShowMenu] = useState(false);
  const [loginUser, setLoginUser] = useContext(LogInUser);
  const userProfilePhoto = loginUser?.img;
  const handleToggleMenu = () => {
    if (!showMenu) {
      setShowMenu(true);
    } else {
      setShowMenu(false);
    }
  };

const StyledBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': {
    right: -3,
    top: 13,
    border: `2px solid ${(theme.vars ?? theme).palette.background.paper}`,
    padding: '0 4px',
  },
}));
const [cart, setCart] = useContext(Cart);
const auth = getAuth(app);
const handleSignOut = ()=> {
  signOut(auth)
  .then(()=> {
    localStorage.removeItem('user');
    setLoginUser(null);
    localStorage.removeItem('jwt');
    setAdmin(false)
  }).catch(err => {
    console.log('some err')
  })
}
  return (

    <div className="sticky top-0 z-50 bg-white">

      <nav className="hidden shadow-md md:flex py-8 md:text-[14px]  md:px-3 lg:px-12 lg:text-[18px] bg-transparent md:font-bold after:bg-black ">
  
        {/*route*/}

        <div className='flex w-full  justify-between'>
            <div className='flex-1'>
            <div className="flex">
          <ul className="flex md:gap-5 lg:gap-10 px-10 text-slate-600">
            <li>
              <Link to="/">Shop</Link>
            </li>
            <li>
              <Link to="/collection">Collection</Link>
            </li>
            <li>
              {admin ? <Link to='admin'>Admin</Link> : <Link to='cart/checkout'>CheckOut</Link>  }
            </li>
           {!loginUser?.email && <li>
              <Link to="register">Register</Link>
            </li>}
            <li>
              {loginUser?.email ? <p className='cursor-pointer' onClick={handleSignOut}>Log Out</p> : <Link to="login" className='whitespace-nowrap'>Log in</Link>  }
            </li>
          </ul>
        </div>
        </div>
        <div className='flex-1'>
            <h1 className=' text-2xl lg:text-[26px] font-bold font-serif text-black text-center'>Z-FOREX</h1>
        </div>
       <div className='flex-1'>
         <div className='flex gap-5 justify-end'>
            <div>
                <div className='relative'>
                    <FaSearch className='absolute ms-[180px] lg:ms-[235px] mt-[16px] cursor-pointer' />
                <input className='bg-slate-50 border-2 outline-none focus:border-pink-500 px-3 lg:px-4 py-2' type="search" placeholder='Search.' name="" id="" />
                </div>
            </div>
           <ul>
            <li><Link to='cart'><IconButton aria-label="cart">
      <StyledBadge badgeContent={`${cart.length}`} color="secondary">
        <ShoppingCartIcon />
      </StyledBadge>
    </IconButton></Link></li>
           </ul>
           {loginUser?.email && <div className='w-10 h-10  '>
            <img className='w-full shadow-sm border-2 border-sky-800 h-full rounded-full' src={`${userProfilePhoto ? userProfilePhoto : noUserProfile} `} alt="" />
           </div> 
           }
        </div>
       </div>
        </div>
      </nav>
      {/*mobaile*/}
      <nav className="bg-white w-full py-5 px-5 md:hidden relative z-50 shadow-md">
        <div className="w-full flex justify-between ">
          <div className='flex-1'>
            <ul className="flex gap-3 sm:gap-5">
              <li>
                {showMenu ? (
                  <MdClose onClick={handleToggleMenu} className="text-3xl" />
                ) : (
                  <IoMenuSharp
                    onClick={handleToggleMenu}
                    className="text-3xl"
                  />
                )}
              </li>
            </ul>
          </div>
          <div className='flex-1'>
              <h4 className='text-center font-bold '>Z-FLEX</h4>
          </div>
          <div className='flex-1'>
         <div className='flex gap-4 justify-end'>
           <ul>
            <li><Link to='cart'><IconButton aria-label="cart">
      <StyledBadge badgeContent={`${cart.length}`} color="secondary">
        <ShoppingCartIcon />
      </StyledBadge>
    </IconButton> </Link></li>
           </ul>
           <div className='w-10 h-10  '>
            <img className='w-full shadow-sm border-2 border-sky-800 h-full rounded-full' src={userProfilePhoto && userProfilePhoto} alt="no pucture" />
           </div>
        </div>
       </div>
        </div>
        <div className='w-full mt-4 z-[999]'>
           <div className="relative w-full">
  <input
    className="bg-slate-50 outline-none rounded-md focus:border-pink-500 min-w-full border-2 px-3 pr-10 py-1"
    type="search"
    placeholder="Search."
  />

  <FaSearch
    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 cursor-pointer"
  />
</div>
        </div>
        <div
          className={`${showMenu ? "flex h-screen" : "h-0 overflow-hidden"
            } justify-center absolute top-full w-full bg-white  left-0 z-40 font-bold`}
        >
          <ul className="mt-10">
            <li className="mb-5">
              <Link to="/" onClick={() => setShowMenu(false)}>
                Home
              </Link>
            </li>
            <li className="mb-5">
              <Link to="collection" onClick={() => setShowMenu(false)}>
                Collection
              </Link>
            </li>
             <li onClick={() => setShowMenu(false)} className='mb-5'>
              {admin ? <Link to='admin'>Admin</Link> : <Link to='cart/checkout'>CheckOut</Link>  }
            </li>
           {!loginUser?.email && <li>
              <Link to="register">Register</Link>
            </li>}
            <li>
              {loginUser?.email ? <p className='cursor-pointer' onClick={handleSignOut}>Log Out</p> : <Link to="login" onClick={()=> setShowMenu(false)} className='whitespace-nowrap'>Log in</Link>  }
            </li>
            
          </ul>
        </div>
      </nav>
    </div>



  );
};

export default Navbar;