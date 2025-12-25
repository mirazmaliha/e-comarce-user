import logo from './logo.svg';
import './App.css';
import Home from './Componants/Home/Home';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './Componants/ShearedComponants/Navbar/Navbar';
import ProductDetails from './Componants/Product.details/ProductDetails';
import CheckOut from './Componants/CheckOut/CheckOut';
import UseContext, { LogInUser } from './Componants/UseContext/UseContext';
import Carts from './Componants/Cart/Cart';
import Footer from './Componants/ShearedComponants/Fotter/Footer';
import CartCheckOut from './Componants/CartCheckOut/CartCheckOut';
import LogIn from './Componants/LogIn/LogIn';
import Register from './Componants/Register/Register';
import { useEffect } from 'react';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { app } from './Componants/Firebase/FirebaseConfig';
import PrivateRoute from './Componants/PrivateRoute/PrivateRoute';
import AdminVerify from './Componants/Admin/AdminVerify';
import Admin from './Componants/Admin/Admin';
import CheckOutUser from './Componants/checkOutUser/CheckOutUser';
import LargeDeviceDashbord from './Componants/Admin/Dashbord/LargeDeviceDashbord';
import VewOrders from './Componants/Admin/ResentOrders/VewOrders/VewOrders';
import AddProduct from './Componants/Admin/AddProduct/AddProduct';
import Collection from './Componants/Collection/Collection';
{/*pass mongodb'Bo5Idf1vnoGl4Fet'*/}
{/*mongodb+srv://ecomarceOne:Bo5Idf1vnoGl4Fet@realproject.sdmvcpx.mongodb.net/?appName=realProject*/}
function App() {
  //const [loginUser, setLoginUser] = UseContext(LogInUser)
  const auth = getAuth(app);
  useEffect(()=> {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
       if(user){
        const userData = {
          name:user.displayName,
          img:user.photoURL,
          email:user.email,
          uid:user.uid
        }
        localStorage.setItem('user', JSON.stringify(userData));
         // setLoginUser(userData);
       }else{
        localStorage.removeItem('user');
       }
    })
    return ()=> unsubscribe();
  }, [auth])
  return (
    
   <div className='flex flex-col min-h-screen'>
    <UseContext>
    <AdminVerify>
      <BrowserRouter>
      <CheckOutUser/>
     <Navbar/>
      <main className='flex-grow min-h-[70vh]'>
        <Routes>
        
        <Route path='/' element={<Home/>}/>
        <Route path='/collection' element={<Collection/>} />
        <Route path='/productdetails/:id' element={<ProductDetails/>}/>
        <Route path='/productdetails/:id/checkout' element={<PrivateRoute>
          <CheckOut/>
        </PrivateRoute>}/>
        <Route path='/cart' element={<Carts/>}/>
        <Route path='/cart/cartcheckout' element={<PrivateRoute>
          <CartCheckOut/>
        </PrivateRoute>} />
        <Route path='/login' element={<LogIn/>}/>
        <Route path='/cart/checkout' element={<PrivateRoute>
          <CartCheckOut/>
        </PrivateRoute>}/>
        <Route path='/admin' element={<PrivateRoute>
          <Admin/>
        </PrivateRoute>}>
        <Route  index element={<LargeDeviceDashbord/>}/>
        <Route path='addproducts' element={<AddProduct/>}/>
        </Route>
        <Route path='/admin/veworders' element={<VewOrders/>} />
        <Route path='/register' element={<Register/>}/>
      </Routes>
      </main>
      <Footer/>
      </BrowserRouter>
    </AdminVerify>
   </UseContext>
   </div>
    
  );
}

export default App;
