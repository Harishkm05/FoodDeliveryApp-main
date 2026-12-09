import React from 'react'
import './AppDownload.css';
import { assets } from '../assets/assets';
const AppDownload = () => {
  return (
    <div className='appdownload ' id='appdownload'>
      <p>For Better Experience download<br></br>
      Tomato App </p>
      <div className="app-store ">
        <img className='app-img' src={assets.app_store} alt='/'></img>
        <img className='app-img' src={assets.play_store} alt='/'></img>

      </div>
    </div>
  )
}

export default AppDownload
