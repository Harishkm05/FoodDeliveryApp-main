import React, { useState } from 'react'
import Navbar from './Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Cart from './pages/cart/Cart';
import Home from './pages/Home1/Home';
import PlaceOrder from './pages/PlaceOrder/PlaceOrder';
import Footer from './footer/Footer';
import Loginpopup from './LoginPopup/Loginpopup.jsx';
const App = () => {
  const [showLogin,setShowLogin] = useState(false);
  return (
    <>
    {showLogin?<Loginpopup setShowLogin={setShowLogin}/>:<></>}
     <div className='App'>
      <Navbar setShowLogin={setShowLogin}/>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/cart" element={<Cart />}></Route>
        <Route path="/PlaceOrder" element={<PlaceOrder />}></Route>
      </Routes>
    </div>
      <Footer />

    </>
   
  )
}

export default App;
