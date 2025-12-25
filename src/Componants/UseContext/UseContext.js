import React, { createContext, useEffect, useState } from 'react';
export const CheckOutProductId = createContext();
export const Cart = createContext();
export const LogInUser = createContext();
export const AdminContext = createContext();
export const checkoutContext = createContext();

const UseContext = ({ children }) => {
  const [admin, setAdmin] = useState(false);
  const [id, setId] = useState("");
  const [cart, setCart] = useState([]);
  const [checkout, setCheckout] = useState([]);
  const [loginUser, setLoginUser] = useState(() => {
    return JSON.parse(localStorage.getItem('user'))
  });
  const email = loginUser?.email;
  useEffect(() => {
    fetch(`https://e-comarce-jdk7.onrender.com/cartproducts?email=${email}`, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${localStorage.getItem('jwt')}` // Include the token in the Authorization header
      }
    })
      .then(res => res.json())
      .then(data => {
        setCart(data)
      }).catch(err => {
        console.log(err)
      })
  }, [])
  
  return (
    <CheckOutProductId.Provider value={[id, setId]}>
      <Cart.Provider value={[cart, setCart]}>
        <LogInUser.Provider value={[loginUser, setLoginUser]}>
          <AdminContext.Provider value={[admin, setAdmin]}>
            <checkoutContext.Provider value={[checkout, setCheckout]}>
              {children}
            </checkoutContext.Provider>
          </AdminContext.Provider>
        </LogInUser.Provider>
      </Cart.Provider>
    </CheckOutProductId.Provider>
  );
};

export default UseContext;