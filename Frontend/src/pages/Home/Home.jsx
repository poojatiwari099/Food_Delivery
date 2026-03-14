import React, { useState } from 'react'
import Header from "../../componenets/Header/Header"
import "./Home.css"
import ExploerMenu from '../../componenets/ExploerMenu/ExploerMenu'
import FoodDisplay from '../../componenets/FoodDisplay/FoodDisplay'
import AppDownload from '../../componenets/AppDownload/AppDownload'
const Home = () => {
  const [category, setCategory] = useState("All")
  return (
    <div>
    <Header/>
    <ExploerMenu category={category} setCategory={setCategory}/>
     <FoodDisplay category={category}/>
     <AppDownload/>
    </div>
  )
}

export default Home