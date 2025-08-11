import React, { useState } from 'react'
import Header from '../../Header/Header'
import ExploreMenu from '../../ExploreMenu.js/ExploreMenu'
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay'; 
import AppDownload from '../../components/AppDownloads/AppDownload';

const Home = () => {

  // state variable category
  const [category,setCategory] = useState("All");

  return (
    <div>
      <Header/>
      <ExploreMenu category={category} setCategory={setCategory}/>
      <FoodDisplay category={category} />  
      <AppDownload />
    </div>
  )
}

export default Home
