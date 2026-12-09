import React, { useContext } from 'react'
import './DisplayFood.css';
import { StoreContext } from '../Context/StoreContext';
import FoodItem from '../FoodItem/FoodItem.jsx';

const DisplayFood = ({ category }) => {
  const { food_list } = useContext(StoreContext);
  return (
    <div className='food-display' id='food-display'>
      <h1>Top dishes near you</h1>.
      <div className="fooditms">
        {food_list.map((item, index) => {
          if (category === 'All' || category === item.category) {
            return <FoodItem key={index} id={item._id} name={item.name} image={item.image} price={item.price} description={item.description} />

          }
        })}
      </div>

    </div>
  )
}

export default DisplayFood
