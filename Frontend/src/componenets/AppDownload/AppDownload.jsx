import React from 'react'
import "./AppDownload.css"
import { assests } from '../../assets/assets'


const AppDownload = () => {
  return (
    <div className='app-download' id="app-download">
      <p>
        For Better Experience Download <br />
        Tomato App
      </p>

      <div className='app-download-platforms'>
         <img 
    src={assests.play_store} 
    alt='Play Store'
    className='play-store'
  />
        <img src={assests.app_store} alt='App Store' />
      </div>
    </div>
  )
}

export default AppDownload
