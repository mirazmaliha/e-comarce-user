import React, { useState } from 'react';

const AddProduct = () => {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [des, setDes] = useState("");
    const [category, setCategory] = useState("");
    const [photo, setPhoto] = useState(null);
    console.log("photo", photo);
    const handleProductUpload = (e) => {
        e.preventDefault();
        if(photo){
                    const reader = new FileReader();
        reader.onloadend = () => {
        const base64 = reader.result;
         fetch('https://e-comarce-jdk7.onrender.com/addproduct', {
             method: 'POST', // Specify the method
             headers: {
                     'Content-Type': 'application/json', // Indicate the content type
            },
              body: JSON.stringify({price:price, name:name, des:des, category:category, image:base64})
        }).then(res => res.json())
        .then(data => {
            console.log(data);
            alert('success full')
        }).catch(err => {
            console.log(err)
        })
        }
        reader.readAsDataURL(photo);
        }else{
            return;
        }
        
    }
    return (
        <div className='bg-slate-100 font-bold text-gray-600 font-serif flex justify-center min-h-screen items-center w-full'>
            <div className=' bg-white h-fit px-4 py-4 md:w-96 lg:w-[500px]'>
                <div>
                    <h1 className='text-center text-green-400 font-bold'>ADD PRODUCT</h1>
                </div>
               <div className='w-full'>
                 <form onSubmit={handleProductUpload} action="" className='w-full'>
                <input value={name} onChange={(e) => setName(e.target.value)} className='w-full outline-none border-2 focus:border-green-500  mb-2 px-3 py-2' type="text" placeholder='Product Name' />
                <input onChange={(e) => setDes(e.target.value)} value={des} className='w-full mb-2 outline-none border-2 focus:border-green-500   px-3 py-2' type="text" placeholder='Product Description' />
                 <input onChange={(e) => setPrice(e.target.value)} value={price} className='w-full outline-none border-2 focus:border-green-500 mb-2  px-3 py-2' type="text" placeholder='Product Price' />
                 <label for="options">Product Category:</label>
                 <select value={category} onChange={(e) => setCategory(e.target.value)} className='bg-white border-2 focus:border-green-400 w-full px-3 py-2' id="options" name="options_group">
                 <option value="value1">Option A</option>
                 <option value="value2" >Option B</option>
                 <option value="value3">Option C</option>
                 </select>
                  <label className=' block my-2 w-full outline-none border-2 focus:border-green-500 mb-2  px-3 py-2' htmlFor="productPhoto">Photo</label>
                 <input onChange={(e) => setPhoto(e.target.files[0])} className='hidden' type="file" name="" id="productPhoto" />
                <button type='submit' className='w-full py-2 bg-gradient-to-r from-blue-500 to-cyan-400 shadow-md hover:shadow-lg text-white transition-all duration-200'>
                    Add product
                </button>
            </form>
            </div>
        </div>
        </div>
    );
};

export default AddProduct;