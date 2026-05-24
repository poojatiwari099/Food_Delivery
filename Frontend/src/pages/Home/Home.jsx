import React, { useState, useContext } from 'react'
import Header from "../../componenets/Header/Header"
import "./Home.css"
import ExploerMenu from '../../componenets/ExploerMenu/ExploerMenu'
import FoodDisplay from '../../componenets/FoodDisplay/FoodDisplay'
import AppDownload from '../../componenets/AppDownload/AppDownload'
import { StoreContext } from '../../context/storeContext'

const Home = () => {
  const { category, setCategory } = useContext(StoreContext)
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