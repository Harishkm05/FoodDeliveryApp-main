import React, { Profiler, useContext, useState } from 'react'
import { assets } from '../assets/assets';
import "./Navbar.css";
import { Link, useNavigate } from 'react-router-dom';
import { StoreContext } from '../Context/StoreContext';
const Navbar = ({setShowLogin}) => {
    const {getTotalCartValue,token,setToken} = useContext(StoreContext);
 
    const navigate = useNavigate();
     
const logout = ()=>{
  localStorage.removeItem("token");
  setToken("");
  navigate("/");
}

    const [menu,setmenu] = useState("home");
    return (
        <div className='navbar'>
            <Link to='/'><img className='navbar-logo' src={assets.logo} alt='logo-img'></img></Link>
            
            <ul className="navbar-menu">
                <Link  to='/' onClick={()=>{setmenu("home")}} className={menu=="home" ? 'active' :" "}>Home</Link>
                <a  href='#explore-menu' onClick={()=>{setmenu("menu")}} className={menu=="menu" ? 'active' :" "}>Menu</a>
                <a  href='#appdownload' onClick={()=>{setmenu("mobile-App")}} className={menu=="mobile-App" ? 'active' :" "}>mobile-App</a>
                <a href='#Contact' onClick={()=>{setmenu("Contact Us")}} className={menu=="Contact Us" ? 'active' :" "}>Contact Us</a>
            </ul>
         <div className="navbar-right">
            <img src={assets.search_icon} alt='search-icon'></img>
            <div className="navbar-search-icon">
                <Link to='/cart'><img src={assets.basket_icon} alt=""></img>
                 <div  className={getTotalCartValue()==0?"":"dot"}></div>
                </Link>
               
            </div>
            {!token? <button onClick={()=>setShowLogin(true)} className='btn'>SignUp</button>:
            <div className='navbar-profile'>
                <img src={assets.profile_icon} alt=''></img>
                <ul className='nav-profile-dropdown'>
                    <li><img src={assets.bag_icon} alt="" /><p>Orders</p></li>
                    
                    <li onClick={logout} ><img src={assets.logout_icon} alt=''></img><p>Logout</p></li>
                </ul>
                </div>}
           
         </div>
        </div>
    )
}

export default Navbar;
