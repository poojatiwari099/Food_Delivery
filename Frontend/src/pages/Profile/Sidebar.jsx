import React from 'react'
import './Profile.css'
import { 
  LayoutDashboard, 
  User, 
  ShoppingBag, 
  Heart, 
  MapPin, 
  Settings, 
  LogOut 
} from 'lucide-react'

const Sidebar = ({ activeSection, setActiveSection, logout }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'profile', label: 'My Profile', icon: <User size={20} /> },
    { id: 'orders', label: 'Order History', icon: <ShoppingBag size={20} /> },
    { id: 'wishlist', label: 'Wishlist', icon: <Heart size={20} /> },
    { id: 'addresses', label: 'Saved Addresses', icon: <MapPin size={20} /> },
    { id: 'settings', label: 'Account Settings', icon: <Settings size={20} /> },
  ]

  return (
    <div className="profile-sidebar">
      <div className="sidebar-menu">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`sidebar-link ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => setActiveSection(item.id)}
          >
            <span className="icon">{item.icon}</span>
            <span className="label">{item.label}</span>
          </button>
        ))}
      </div>
      <button className="sidebar-logout" onClick={logout}>
        <span className="icon"><LogOut size={20} /></span>
        <span className="label">Logout</span>
      </button>
    </div>
  )
}

export default Sidebar
