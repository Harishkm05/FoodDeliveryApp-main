import React from 'react'
import './ExploreMenu.css';
import { menu_list } from '../assets/assets';
const ExploreMenu = ({category,setCategory}) => {
  return (
    <div className='explore-menu' id='explore-menu'>
        <h1>Explore our menu</h1>
        <p className='explore-menu-text'>Explore our delicious menu crafted to satisfy every craving, featuring a perfect blend of fresh ingredients, rich flavors, and culinary creativity. From mouth-watering appetizers and hearty main courses to delightful desserts and refreshing beverages, each dish is thoughtfully prepared to deliver an unforgettable dining experience.</p>
       <div className="explore-menu-list">
        {menu_list.map((item,index)=>{
            return (
                <div onClick={()=>setCategory(prev=> prev === item.menu_name ? "All" : item.menu_name)} key={index} className="explore-menu-list-item">
                     <img className={category === item.menu_name ? 'Active' : ""} src={item.menu_image} alt='/'></img>
                     <p>{item.menu_name}</p>
                </div>
            )
        })} 
       </div>
       <hr/>
    </div>
  )
}

export default ExploreMenu
