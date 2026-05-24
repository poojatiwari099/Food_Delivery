import React, { useState } from 'react'
import Navbar from './componenets/Navbar/Navbar'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import Footer from './Footer/Footer'
import LoginPopup from './componenets/LoginPopup/LoginPopup'
import  Verify  from './pages/verify/Verify'
import Myorder from './pages/Myorder/Myorder'
import ProfilePage from './pages/Profile/ProfilePage'
import Contact from './pages/Contact/Contact'
import ProductDetails from './pages/ProductDetails/ProductDetails'
import WishlistPage from './pages/WishlistPage'
import ResetPassword from './pages/ResetPassword/ResetPassword'
import ForgotPassword from './pages/ForgotPassword/ForgotPassword'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  const [showLogin,setShowLogin] = useState(false);
  return (
    <>
    <ToastContainer position="bottom-right" />
    {showLogin?<LoginPopup setShowLogin ={setShowLogin}/>:<></>}
    <div className='container'>
      <Navbar setShowLogin ={setShowLogin} />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/wishlist' element={<WishlistPage />} />
        <Route path='/order' element={<PlaceOrder/>} /> 
        <Route path='/verify' element={<Verify/>} />
        <Route path='/myorders' element={<Myorder/>} />
        <Route path='/profile' element={<ProfilePage/>} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='/product/:id' element={<ProductDetails />} />
        <Route path='/reset-password/:token' element={<ResetPassword />} />
        <Route path='/forgot-password' element={<ForgotPassword />} />
      </Routes>
    </div>
    <Footer/>
    </>
  )
}

export default App
