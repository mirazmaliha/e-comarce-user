import React, { useContext, useEffect, useState } from 'react';
import Data from '../FakeData.json';
import { Link, useParams } from 'react-router-dom';
import { FaShoppingCart } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa6";
import ProductDetailsChaild from './ProductDetailsChaild';
import { Cart, LogInUser } from '../UseContext/UseContext';

const ProductDetails = () => {
    const [cart, setCart] = useContext(Cart);
    const [pd, setPd] = useState({});
    const { id } = useParams();
    useEffect(() => {
        const filter = Data.find(pd => pd.id.toString() === id.toString());
        setPd(filter);
    }, [id])
    const [quantity, setQuantity] = useState(1);
    const handleMinasQuantity = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1)
        }
    }
    const products = Data;
    const fourProducts = products.slice(0, 6);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [loginUser, setLoginUser] = useContext(LogInUser);
    const email = loginUser?.email;
    const [buttonStutus, setButtonStutust] = useState(false)
    const handleAddCart = (pd) => {
        setSuccess("");
        setError("");
        setButtonStutust(false);
        
        const filterCart = cart.filter(pds => pds.id.toString() === pd.id.toString());
        if(filterCart.length > 0){
            alert("alredy added");
            return
        }else{
            fetch('https://e-comarce-jdk7.onrender.com/addcart', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json' // Indicate the type of content being sent
            },
            body: JSON.stringify({quantity:quantity, totalPrice:quantity * pd.price, price:pd.price, img:pd.img, id:pd.id, des:pd.des, email:email, date:new Date()})
        }).then(res => res.json())
        .then(data => {
            setButtonStutust(true);
            const newCart = [...cart, pd];
            setCart(newCart);
        }).catch(err => {
            console.log(err)
        })
        }
    }
    return (
        <div className='px-4  py-5 '>
            <div className='grid grid-cols-1 md:grid-cols-2'>
                <div className='flex-1'>
                    <div className=' w-[95%] md:w-[60%] mx-auto'>
                        <img className='w-full' src={pd.img} alt="" />
                    </div>
                </div>
                <div className='flex-1 font-mono'>
                    <div>
                        <h1 className='text-[18px] sm:text-2xl  text-gray-500 font-bold'>{pd.name}</h1>
                        <p className='text-[15px] sm:text-[18px] font-bold text-gray-500 my-4'>{pd.des}</p>
                        <h3 className='font-bold sm:text-2xl text-green-400'>${pd.price}</h3>
                        <div className='my-4'>
                            <label className='sm:text-2xl font-bold ' for="myDropdown">SIZE</label><br />
                            <select className='w-56 py-3 text-center bg-slate-100' id="myDropdown" name="selectedOption">
                                <option value="M">M</option>
                                <option value="X">X</option>
                                <option value="XL" selected>XL</option>
                            </select>
                        </div>
                        <div>
                            <p className='sm:text-2xl font-bold my-2'>Quantity</p>
                            <div className='flex justify-center items-center bg-white w-56 border-2 rounded-full py-3 gap-8 font-bold'>
                                <FaMinus onClick={() => handleMinasQuantity()} className='cursor-pointer' /> <p>{quantity}</p> <FaPlus onClick={() => setQuantity(quantity + 1)} className='cursor-pointer' />
                            </div>
                        </div>
                        <div>
                            {!buttonStutus ? <button onClick={() => handleAddCart(pd)} className='border-2 flex border-black justify-center px-4 py-2 hover:bg-black hover:text-white font-bold sm:w-80 w-full transition-all duration-300 my-3 active:px-3  shadow-md rounded-lg'>Add to cart <FaShoppingCart className='mt-1 ms-2' /></button> : <p className='bg-green-400 px-4 py-2 my-3 rounded-lg font-mono text-white font-bold sm:w-80 w-full shadow-md text-center'>added to cart ..</p>}
                            <Link to={`/productdetails/${id}/checkout`}>
                                <button className='border-2 border-black px-4 py-2 hover:bg-black hover:text-white sm:w-80 w-full font-bold transition-all duration-300 my-3 active:px-3 rounded-lg shadow-md'>Buy now</button></Link>
                            {success && <p className='text-center rounded-lg shadow-md bg-green-500 font-bold text-white'>{success}</p>}
                            {error && <p className='text-center rounded-lg shadow-md bg-red-500 font-bold text-white'>{error}</p>}
                        </div>
                    </div>
                </div>
            </div>
            <div className='my-10'>
                <h1 className='sm:text-2xl my-4 font-bold text-gray-500'>You May Also Like</h1>
                <div className='grid  grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-4'>
                    {
                        fourProducts.map(pd => <ProductDetailsChaild key={pd.id} products={pd} />)
                    }
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;