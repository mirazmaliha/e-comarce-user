import React, { useContext, useState } from 'react';
import { MdOutlineEmail } from "react-icons/md";
import { IoLockClosedOutline } from "react-icons/io5";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogInUser } from '../UseContext/UseContext';
import { getAuth, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { app } from '../Firebase/FirebaseConfig';

const LogIn = () => {

    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from?.pathname || '/';
    const [loginUser, setLoginUser] = useContext(LogInUser);
    const [show, setShow] = useState(false);
    const handleShowPass = () => {
        if (!show) {
            setShow(true)
        } else {
            setShow(false)
        }
    }

    const googleProvider = new GoogleAuthProvider();
    const auth = getAuth(app);
    const handleGoogleSignUp = (e) => {
        e.preventDefault();
        signInWithPopup(auth, googleProvider)
            .then(result => {
                const userData = {
                    name: result.user.displayName,
                    img: result.user.photoURL,
                    email: result.user.email,
                    uid:result.user.uid
                }
                setLoginUser(userData);
                fetch('https://e-comarce-jdk7.onrender.com/userCollection', {
                    method: 'POST', 
                    headers: {
                        'Content-Type': 'application/json' 
                    },
                    body: JSON.stringify(userData)
                }).then(res => res.json())
                .then(result => {
                    console.log(result)
                }).catch(err => {
                    console.log(err)
                });
                return result.user.getIdToken(true)
            }).then(idToken => {
                localStorage.setItem('jwt', idToken);
                navigate(from, { replace: true })
            })
            .catch(err => {
                console.log('some error for login try againt now')
            })
    }
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loginErr, setLoginErr] = useState("");
    const handleEmailOrPassowrdSignIn = () => {
        setLoginErr("");
        signInWithEmailAndPassword(auth, email, password)
            .then(result => {
                const userData = {
                    name: result.user.displayName,
                    img: result.user.photoURL,
                    email: result.user.email,
                    uid:result.user.uid
                }
                setLoginUser(userData);
                return result.user.getIdToken(true);

            }).then(idToken => {
                localStorage.setItem('jwt', idToken);
                navigate(from, { replace: true })
            }).catch(err => {
                setLoginErr("password don't match")
            });
    }
    return (
        <div className='flex  bg-slate-50 justify-center items-center min-h-screen'>
            <div className='bg-white rounded-md shadow-md h-auto w-full sm:w-[60%] md:w-[40%] lg:w-[30%] px-5 py-4'>
                <div className='relative'>
                    <MdOutlineEmail className='absolute text-gray-200  mx-2 mt-3 text-[20px]' />
                    <input onBlur={(e) => setEmail(e.target.value)} className='w-full text-gray-500 font-semibold border-[2px] rounded-lg  ps-8 py-2 outline-none border-gray-200 focus:border-gray-600' type="email" name="" placeholder='Email' id="" />
                </div>
                <div className='relative mt-4'>
                    <IoLockClosedOutline className='absolute text-gray-200  mx-2 mt-3 text-[20px]' />
                    <input className='w-full font-semibold text-gray-500 border-[2px] rounded-lg  ps-8 py-2 outline-none border-gray-200 focus:border-gray-600' type={`${show ? 'text' : 'password'}`} name="" onBlur={(e) => setPassword(e.target.value)} placeholder='Password' id="" />
                </div>
                <div className='w-full my-1 flex font-serif font-medium justify-between'>
                    <div>

                        <input onChange={handleShowPass} type="checkbox" name="" id="show" />
                        <label htmlFor="show" className='font-bold text-gray-300 ms-2 text-[13px]'>{show ? 'Hide password' : 'Show Password'}</label>
                    </div>
                    <small className='text-gray-400 hover:text-blue-500 hover:underline transition-all duration-150'>Forgate Password</small>
                </div>
                <div className='mt-4'>
                    <input onClick={handleEmailOrPassowrdSignIn} className='w-full  rounded-lg   py-2 outline-none cursor-pointer bg-gradient-to-tr from-violet-600 to-blue-500 font-bold text-gray-50 shadow-md hover:shadow-lg transition-all duration-200  ' value='Log In' type="button" name="" placeholder='Password' id="" />
                    <small className='font-semibold w-full text-center text-red-500 text-[10px] font-sans'>{loginErr}</small>
                </div>
                <div className='flex font-bold text-gray-500 items-center gap-2 mt-4'>
                    <hr className='border-2 w-[50%]' /> <small>Or</small> <hr className='border-2 w-[50%]' />
                </div>
                <div>
                    <button onClick={handleGoogleSignUp} className='w-full flex items-center justify-center bg-slate-100 py-2 border-2 rounded-lg shadow-sm'><FcGoogle className='mx-2' />Log in with google</button>
                </div>
                <div>
                    <div className='flex font-mono font-semibold my-2 justify-center'>
                        <small>Don't Have An Account </small> <Link to='/register' className=' mx-1 text-[13px] text-violet-500'>Register</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LogIn;