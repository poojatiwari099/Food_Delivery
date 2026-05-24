import React, { useState } from 'react'
import './Sidebar.css'
import { NavLink } from 'react-router-dom'
import { 
    LayoutDashboard, 
    PlusCircle, 
    List, 
    ShoppingCart, 
    TrendingUp, 
    Clock, 
    Truck, 
    CheckCircle2, 
    XCircle,
    ChevronDown,
    LogOut
} from 'lucide-react';

const Sidebar = ({ setToken }) => {
    const [isOrdersOpen, setIsOrdersOpen] = useState(false);

    const toggleOrders = (e) => {
        setIsOrdersOpen(!isOrdersOpen);
    };

    const handleLogout = () => {
        // Clear auth data
        localStorage.removeItem('adminToken');
        if (setToken) {
            setToken('');
        }
        // Force a redirect to clear all state and show login cleanly
        window.location.href = '/'; 
    };

    return (
        <aside className='sidebar'>
            <div className='sidebar-header'>
                <span className='sidebar-section-label'>Main Menu</span>
            </div>

            <nav className='sidebar-options'>
                <NavLink
                    to="/dashboard"
                    className={({ isActive }) => `sidebar-option${isActive ? ' active' : ''}`}
                >
                    <span className="sidebar-icon-wrap"><LayoutDashboard size={18} strokeWidth={2} /></span>
                    <span className="sidebar-label">Dashboard</span>
                    <span className="sidebar-active-indicator"></span>
                </NavLink>

                <NavLink
                    to="/add"
                    className={({ isActive }) => `sidebar-option${isActive ? ' active' : ''}`}
                >
                    <span className="sidebar-icon-wrap"><PlusCircle size={18} strokeWidth={2} /></span>
                    <span className="sidebar-label">Add Items</span>
                    <span className="sidebar-active-indicator"></span>
                </NavLink>

                <NavLink
                    to="/list"
                    className={({ isActive }) => `sidebar-option${isActive ? ' active' : ''}`}
                >
                    <span className="sidebar-icon-wrap"><List size={18} strokeWidth={2} /></span>
                    <span className="sidebar-label">All Items</span>
                    <span className="sidebar-active-indicator"></span>
                </NavLink>

                {/* Orders Dropdown Parent */}
                <div className={`sidebar-dropdown ${isOrdersOpen ? 'open' : ''}`}>
                    <div className="sidebar-option dropdown-trigger" onClick={toggleOrders}>
                        <span className="sidebar-icon-wrap"><ShoppingCart size={18} strokeWidth={2} /></span>
                        <span className="sidebar-label">Orders</span>
                        <ChevronDown size={14} className={`dropdown-chevron ${isOrdersOpen ? 'rotate' : ''}`} />
                    </div>
                    
                    <div className="sidebar-sub-options">
                        <NavLink to="/order" className={({ isActive }) => `sub-option${isActive ? ' active' : ''}`}>
                            <span className="sub-dot"></span>
                            <span>All Orders</span>
                        </NavLink>
                        <NavLink to="/orders/processing" className={({ isActive }) => `sub-option${isActive ? ' active' : ''}`}>
                            <Clock size={14} />
                            <span>Processing</span>
                        </NavLink>
                        <NavLink to="/orders/out-for-delivery" className={({ isActive }) => `sub-option${isActive ? ' active' : ''}`}>
                            <Truck size={14} />
                            <span>Out for Delivery</span>
                        </NavLink>
                        <NavLink to="/orders/delivered" className={({ isActive }) => `sub-option${isActive ? ' active' : ''}`}>
                            <CheckCircle2 size={14} />
                            <span>Delivered</span>
                        </NavLink>
                        <NavLink to="/orders/cancelled" className={({ isActive }) => `sub-option${isActive ? ' active' : ''}`}>
                            <XCircle size={14} />
                            <span>Cancelled</span>
                        </NavLink>
                    </div>
                </div>
            </nav>

            <div className="sidebar-footer">
                <button className="sidebar-logout-card" onClick={handleLogout}>
                    <LogOut size={18} className="logout-card-icon" />
                    <div className="logout-card-text">
                        <span className="logout-title">Logout</span>
                        <span className="logout-sub">Exit session</span>
                    </div>
                </button>
            </div>
        </aside>
    )
}

export default Sidebar