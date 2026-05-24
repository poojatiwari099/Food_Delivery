import React, { useState, useContext, useEffect } from 'react'
import { StoreContext } from '../../context/storeContext'
import { useNavigate } from 'react-router-dom'
import './Profile.css'

// Sub-components
import Sidebar from './Sidebar'
import Dashboard from './Dashboard'
import ProfileForm from './ProfileForm'
import OrderHistory from './OrderHistory'
import Wishlist from './Wishlist'
import AddressManager from './AddressManager'
import Settings from './Settings'

const ProfilePage = () => {
  const [activeSection, setActiveSection] = useState('dashboard')
  const { token, setToken, userData } = useContext(StoreContext)
  const navigate = useNavigate()

  useEffect(() => {
    if (!token) {
      navigate('/')
    }
  }, [token])

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    navigate("/");
  }

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard': return <Dashboard setActiveSection={setActiveSection} />
      case 'profile': return <ProfileForm />
      case 'orders': return <OrderHistory />
      case 'wishlist': return <Wishlist />
      case 'addresses': return <AddressManager />
      case 'settings': return <Settings />
      default: return <ProfileForm />
    }
  }

  if (!userData) return <div className="loader-container"><div className="loader"></div></div>

  return (
    <div className="profile-page-wrapper">
      <div className="profile-container">
        <div className="profile-layout">
          <Sidebar 
            activeSection={activeSection} 
            setActiveSection={setActiveSection} 
            logout={logout}
          />
          <div className="profile-content-area">
            {renderSection()}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage
