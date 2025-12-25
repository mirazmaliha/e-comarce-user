import React, { useEffect } from 'react';

const CheckOutUser = () => {
    useEffect(()=> {
     fetch('https://e-comarce-jdk7.onrender.com/checkoutuser')
     .then(res => res.json())
     .then(data => {
        console.log('checkout user', data)
     })
     .catch(err => {
        console.log(err)
     })
    }, [])
    return (
        <div>
            
        </div>
    );
};

export default CheckOutUser;