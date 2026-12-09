import React from 'react'
import './Footer.css';
import { assets } from '../assets/assets.js';
import { Link } from 'react-router-dom';
import Home from '../pages/Home1/Home.jsx';
const Footer = () => {
    return (
      
          <div  className='Container '>
            <div className="row">
              
                <div className="col-4 mt-3 ms-5">
                    <img style={{width:'110px'}} src={assets.logo} alt='/'></img>
                    <p className='mt-3 foodpara '>Discover, order, and enjoy — all in one place. Our mission is to make food delivery effortless by connecting you with top-rated restaurants and delivering quality meals quickly and reliably. Your next favorite dish is just moments away.
                    </p> 
                    <p>
                        <img className='ms-2' src={assets.facebook_icon} alt='/'></img>
                        <img className='ms-2' src={assets.twitter_icon} alt='/'></img>
                        <img className='ms-2' src={assets.linkedin_icon} alt='/'></img>

                    </p>
                  

                </div>
                <div className="col-3 ms-5 mt-3">
                    <h2 className='fs-3 mb-3'>COMPANY</h2>
                    <ul className='list'>
                        <li>Home</li>
                        <li>About Us</li>
                        <li>Delivery</li>
                        <li>Privacy Policy</li>

                    </ul>
                </div>
                <div className="col-3 mt-3 me-3 " id='Contact'>
                    <h2 className='fs-3 mb-3'>GET IN TOUCH</h2>
                    <ul className='list'>
                        <li>Ph.no : +91 886-225-1545</li>
                        <li>Email : tomato@gmail.com</li>
                    </ul>
                </div>
              
            </div>
              <hr ></hr>
              <p className=' list text-center mb-0 pb-2'>© 2026 Tomato. All rights reserved. Delivering happiness, one meal at a time.
</p>

        </div>


      
    )
}

export default Footer;
