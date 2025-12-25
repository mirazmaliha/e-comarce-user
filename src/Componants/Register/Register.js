import React, { useContext, useState } from 'react';
import { MdOutlineEmail } from "react-icons/md";
import { IoLockClosedOutline } from "react-icons/io5";
import { FcGoogle } from "react-icons/fc";
import { FaRegUser } from "react-icons/fa";
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {app} from '../Firebase/FirebaseConfig';
import {createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, signInWithPopup} from 'firebase/auth'
import { LogInUser } from '../UseContext/UseContext';

const Register = () => {
    const [loginUser, setLoginUser] = useContext(LogInUser);
        const [show, setShow] = useState(false);
        const handleShowPass = ()=> {
            if(!show){
                setShow(true)
            }else{
                setShow(false)
            }
        }
        const googleProvider =new GoogleAuthProvider();
        const auth = getAuth(app);
        const navigate = useNavigate();
        const location = useLocation();
        const from = location.state?.from?.pathname || '/';
        const handleGoogleSignUp = (e)=> {
           e.preventDefault();
           signInWithPopup(auth, googleProvider)
           .then(result => {
            const userData = {
                name:result.user.displayName,
                img:result.user.photoURL,
                email:result.user.email,
                uid:result.user.uid
            }
            setLoginUser(userData);
            return result.user.getIdToken(true);
           
           }).then(idToken => {
             localStorage.setItem('jwt', idToken);
            navigate(from, {replace:true})
           }).catch(err => {
            console.log('some error for login try againt now')
           })
        }
        const [email, setEmail] = useState("");
        const [password, setPassword] = useState("");
        const [confarmPassword, setConfarmPassword] = useState("");
        const [userName, setUserName] = useState("");
        const [inputBorder, setInputBorder] = useState("border-gray-200");
        const [passErr, setPassErr] = useState("");
        const handleEmailOrPasswordSignUp = ()=> {
           setInputBorder("border-gray-200");
            
            if(password === confarmPassword){
              
            createUserWithEmailAndPassword(auth, email, confarmPassword)
           .then(result => {
            console.log(result.user)
             const userData = {
                name:result.user.displayName,
                img:result.user.photoURL,
                email:result.user.email,
                uid:result.user.uid
            }
            setLoginUser(userData);
            return result.user.getIdToken(true);
           
           }).then(idToken => {
             localStorage.setItem('jwt', idToken);
            navigate(from, {replace:true})
           }).catch(err => {
            console.log(err)
           })

            }else{
                setInputBorder("border-red-500");
                setPassErr("password don't matched");
            }

          
        }
    return (
       <div className='flex  bg-slate-50 justify-center items-center min-h-screen'>
            <div className='bg-white rounded-md shadow-md h-auto w-full sm:w-[60%] md:w-[40%] lg:w-[30%] px-5 py-4'>
                 <div className='relative mt-4 mb-4'>
                    <FaRegUser className='absolute text-gray-200  mx-2 mt-3 text-[20px]' />
               <input className='w-full  border-[2px] rounded-lg  ps-8 py-2 outline-none border-gray-200 focus:border-gray-600' type="text" onBlur={(e)=> setUserName(e.target.value)} name="" placeholder='User Name' id="" />
                </div>
                <div className='relative'>
                    <MdOutlineEmail className='absolute text-gray-200  mx-2 mt-3 text-[20px]' />
               <input onBlur={(e)=> setEmail(e.target.value)} className='w-full border-[2px] rounded-lg  ps-8 py-2 outline-none border-gray-200 focus:border-gray-600' type="email" name="" placeholder='Email' id="" />
                </div>
                <div className='relative mt-4'>
                    <IoLockClosedOutline className='absolute text-gray-200  mx-2 mt-3 text-[20px]' />
               <input onBlur={(e)=> setPassword(e.target.value)} className='w-full  border-[2px] rounded-lg  ps-8 py-2 outline-none border-gray-200 focus:border-gray-600' type={`${show? 'text' : 'password'}`} name="" placeholder='Password' id="" />
                </div>
                 <div className='relative mt-4'>
                    <IoLockClosedOutline className='absolute text-gray-200  mx-2 mt-3 text-[20px]' />
               <input onFocus={()=> setPassErr("")} onBlur={(e)=> setConfarmPassword(e.target.value)} className={`w-full  border-[2px] rounded-lg  ps-8 py-2 outline-none ${inputBorder} focus:border-gray-600`} type={`${show? 'text' : 'password'}`} name="" placeholder='Confarm Password' id="" />
               <small className='text-red-500 text-[10px] font-semibold font-serif'>{passErr}</small>
                </div>
               <div>
                
                <input onChange={handleShowPass} type="checkbox" name="" id="show" />
                <label htmlFor="show" className='font-bold text-gray-300 ms-2 text-[13px]'>{show ? 'Hide password' : 'Show Password'}</label>
               </div>
                <div className='mt-4'>
                    <input onClick={handleEmailOrPasswordSignUp} className='w-full  rounded-lg   py-2 outline-none cursor-pointer bg-gradient-to-tr from-violet-600 to-blue-500 font-bold text-gray-50 shadow-md hover:shadow-lg transition-all duration-200  ' value='Register' type="button" name="" placeholder='Password' id="" />
                </div>
                 <div className='flex font-bold text-gray-500 items-center gap-2 mt-4'>
                    <hr className='border-2 w-[50%]' /> <small>Or</small> <hr className='border-2 w-[50%]' />
                 </div>
                 <div>
                   <button  onClick={handleGoogleSignUp } className='w-full flex items-center justify-center bg-slate-100 font-bold text-gray-500 font-serif py-2 border-2 rounded-lg shadow-sm'><FcGoogle className='mx-2' />Register with google</button>
                 </div>
                 <div>
                    <div className='flex font-mono font-semibold my-2 justify-center'>
                        <small>Alredy Have An Account </small> <Link to='/login' className=' mx-1 text-[13px] text-violet-500'>Log in</Link>
                    </div>
                 </div>
            </div>
        </div>
    );
};

export default Register;