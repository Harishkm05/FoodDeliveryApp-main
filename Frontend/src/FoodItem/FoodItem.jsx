import React, { useContext } from 'react'
import './FoodItem.css'
import { assets } from '../assets/assets'
import { StoreContext } from '../Context/StoreContext';
const FoodItem = ({ id,name, image, price, description }) => {

 
  const {cartItems,addToCart,removeFromCart,url} = useContext(StoreContext);
  return (

    <div className="card">

      <img src={url+"/images/"+image} className="card-img-top" alt="..."></img>


      <div className="card-body">
        {!cartItems[id] ? <img onClick={()=>{addToCart(id)}} className='add' src={assets.add_icon_white} alt='/'></img> :
          <div className='food-item-counter'>
            <img onClick={()=>{removeFromCart(id)}} src={assets.remove_icon_red} alt='/'></img>
            <p>{cartItems[id]}</p>
            <img onClick={()=>{addToCart(id)}} src={assets.add_icon_green} alt='/'></img>

          </div>}
        <h5 className="card-title">{name}</h5> 
        <img src={assets.rating_starts}></img>

        <p className="card-text">{description}</p>
        <p className="card-text">${price}</p> 

      </div>
    </div>

  )
}

export default FoodItem
