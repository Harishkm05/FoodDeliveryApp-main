import React, { useState } from 'react'
import './Home.css'
import Header from '../../Header/Header'
import ExploreMenu from '../../ExploreMenu/ExploreMenu'
import DisplayFood from '../../DisplayFood/DisplayFood'
import AppDownload from '../../AppDownload/AppDownload'
const Home = () => {
  const [category,setCategory] = useState("All");
  return (
    <div>
      <Header />
      <ExploreMenu category={category} setCategory={setCategory} />
      <DisplayFood category={category}  setCategory={setCategory}/>
      <AppDownload />
    </div>
  )
}

export default Home; 
