import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { NavLink } from 'react-router-dom';
import "./Navbar.css";
import { assets } from "../../assets/assets";
import { 
    Search, Bell, ChevronDown, Settings, Sun, Moon,
    LayoutDashboard, PlusCircle, List, ShoppingCart, 
    Clock, Truck, CheckCircle2, XCircle, LogOut, Check, Trash2
} from 'lucide-react';
import { io } from "socket.io-client";
import axios from "axios";
import { toast } from "react-toastify";

const BACKEND_URL = "http://localhost:5000";

const Navbar = ({ 
    isDarkMode, 
    toggleTheme, 
    searchTerm, 
    setSearchTerm, 
    isSidebarOpen, 
    setIsSidebarOpen 
}) => {
    const [isMobileOrdersOpen, setIsMobileOrdersOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [showDropdown, setShowDropdown] = useState(false);

    const toggleMobileOrders = (e) => {
        setIsMobileOrdersOpen(!isMobileOrdersOpen);
    };

    // Fetch Notifications from DB
    const fetchNotifications = async () => {
        try {
            const response = await axios.get(`${BACKEND_URL}/api/notifications`);
            if (response.data.success) {
                setNotifications(response.data.data);
            }
        } catch (error) {
            console.error("Error fetching notifications:", error);
        }
    };

    // Socket connection and listener
    useEffect(() => {
        fetchNotifications();

        const socket = io(BACKEND_URL);

        socket.on("connect", () => {
            console.log("Socket connected to Admin Dashboard:", socket.id);
        });

        socket.on("new-order-notification", (notification) => {
            setNotifications((prev) => [notification, ...prev]);
            playNotificationSound();
            toast.info(notification.message || "New order received!");
        });

        return () => {
            socket.disconnect();
        };
    }, []);

    // Close dropdown on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (showDropdown && !event.target.closest(".notification-container")) {
                setShowDropdown(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [showDropdown]);

    const playNotificationSound = () => {
        try {
            const audio = new Audio("https://assets.mixkit.co/active_storage/sfx/2869/2869-84.wav");
            audio.volume = 0.5;
            audio.play();
        } catch (err) {
            console.error("Audio playback failed:", err);
        }
    };

    // Mark single notification as read
    const handleMarkAsRead = async (id, e) => {
        e.stopPropagation();
        try {
            const response = await axios.put(`${BACKEND_URL}/api/notifications/${id}/read`);
            if (response.data.success) {
                setNotifications((prev) =>
                    prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
                );
            }
        } catch (error) {
            console.error("Error marking notification as read:", error);
        }
    };

    // Mark all notifications as read
    const handleMarkAllAsRead = async () => {
        try {
            const response = await axios.put(`${BACKEND_URL}/api/notifications/read-all`);
            if (response.data.success) {
                setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
                toast.success("All notifications marked as read");
            }
        } catch (error) {
            console.error("Error marking all notifications as read:", error);
        }
    };

    // Delete a notification
    const handleDeleteNotification = async (id, e) => {
        e.stopPropagation();
        try {
            const response = await axios.delete(`${BACKEND_URL}/api/notifications/${id}`);
            if (response.data.success) {
                setNotifications((prev) => prev.filter((n) => n._id !== id));
                toast.success("Notification deleted");
            }
        } catch (error) {
            console.error("Error deleting notification:", error);
        }
    };

    const unreadCount = notifications.filter((n) => !n.isRead).length;

    return (
        <>
            <div className="navbar">
                <div className="navbar-left">
                    <button className="hamburger-btn" onClick={() => setIsSidebarOpen(true)} title="Open Menu">
                        <svg width="22" height="18" viewBox="0 0 22 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1 1.5H21M1 9H13M1 16.5H21" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </button>
                    <img className="logo" src={assets.logo_image} alt="logo" />
                    <div className="navbar-divider"></div>
                    <span className="navbar-brand-text">Admin Panel</span>
                </div>

                <div className="navbar-center">
                    <div className="navbar-search">
                        <Search size={16} className="search-icon-svg" />
                        <input
                            type="text"
                            placeholder="Search orders, products, users..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="navbar-right">
                    <div className="notification-container">
                        <button 
                            className="nav-icon-btn" 
                            title="Notifications"
                            onClick={() => setShowDropdown(!showDropdown)}
                        >
                            <Bell size={18} />
                            {unreadCount > 0 && (
                                <span className="notification-badge">{unreadCount}</span>
                            )}
                        </button>

                        {showDropdown && (
                            <div className="notification-dropdown">
                                <div className="dropdown-header">
                                    <h3>Notifications</h3>
                                    {unreadCount > 0 && (
                                        <button className="mark-all-read-btn" onClick={handleMarkAllAsRead}>
                                            Mark all read
                                        </button>
                                    )}
                                </div>
                                <div className="dropdown-body">
                                    {notifications.length === 0 ? (
                                        <div className="empty-notifications">
                                            <Bell size={32} className="empty-bell-icon" />
                                            <p>No notifications yet</p>
                                        </div>
                                    ) : (
                                        notifications.map((n) => (
                                            <div 
                                                key={n._id} 
                                                className={`notification-item ${n.isRead ? "read" : "unread"}`}
                                                onClick={(e) => !n.isRead && handleMarkAsRead(n._id, e)}
                                            >
                                                <div className="notification-content">
                                                    <div className="notification-title-row">
                                                        <span className="item-title">{n.title}</span>
                                                        {!n.isRead && <span className="unread-indicator"></span>}
                                                    </div>
                                                    <p className="item-message">{n.message}</p>
                                                    <span className="item-time">
                                                        {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {new Date(n.createdAt).toLocaleDateString()}
                                                    </span>
                                                </div>
                                                <div className="notification-actions">
                                                    {!n.isRead && (
                                                        <button 
                                                            className="action-btn mark-read" 
                                                            title="Mark as read"
                                                            onClick={(e) => handleMarkAsRead(n._id, e)}
                                                        >
                                                            <Check size={14} />
                                                        </button>
                                                    )}
                                                    <button 
                                                        className="action-btn delete" 
                                                        title="Delete notification"
                                                        onClick={(e) => handleDeleteNotification(n._id, e)}
                                                    >
                                                        <Trash2 size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                    <button 
                        className="nav-icon-btn theme-toggle" 
                        title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                        onClick={toggleTheme}
                    >
                        {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                    <button className="nav-icon-btn" title="Settings">
                        <Settings size={18} />
                    </button>
                    <div className="navbar-profile">
                        <img className="profile" src={assets.profile_image} alt="profile" />
                        <div className="profile-info">
                            <span className="profile-name">Admin</span>
                            <span className="profile-role">Super Admin</span>
                        </div>
                        <ChevronDown size={14} className="profile-chevron" />
                    </div>
                </div>
            </div>

            {createPortal(
                <>
                    {/* Mobile Sidebar Overlay */}
                    <div 
                        className={`admin-sidebar-overlay ${isSidebarOpen ? "open" : ""}`} 
                        onClick={() => setIsSidebarOpen(false)}
                    ></div>

                    {/* Mobile Sidebar Drawer */}
                    <div className={`admin-mobile-sidebar ${isSidebarOpen ? "open" : ""}`}>
                        <div className="sidebar-header">
                            <div className="navbar-left">
                                <img className="logo" src={assets.logo_image} alt="logo" />
                                <span className="navbar-brand-text">Admin</span>
                            </div>
                            <button className="sidebar-close" onClick={() => setIsSidebarOpen(false)}>
                                &times;
                            </button>
                        </div>

                        <nav className="sidebar-options">
                            <span className='sidebar-section-label-mobile'>Main Menu</span>

                            <NavLink
                                to="/dashboard"
                                className={({ isActive }) => `sidebar-option${isActive ? ' active' : ''}`}
                                onClick={() => setIsSidebarOpen(false)}
                            >
                                <span className="sidebar-icon-wrap"><LayoutDashboard size={18} strokeWidth={2} /></span>
                                <span className="sidebar-label">Dashboard</span>
                                <span className="sidebar-active-indicator"></span>
                            </NavLink>

                            <NavLink
                                to="/add"
                                className={({ isActive }) => `sidebar-option${isActive ? ' active' : ''}`}
                                onClick={() => setIsSidebarOpen(false)}
                            >
                                <span className="sidebar-icon-wrap"><PlusCircle size={18} strokeWidth={2} /></span>
                                <span className="sidebar-label">Add Items</span>
                                <span className="sidebar-active-indicator"></span>
                            </NavLink>

                            <NavLink
                                to="/list"
                                className={({ isActive }) => `sidebar-option${isActive ? ' active' : ''}`}
                                onClick={() => setIsSidebarOpen(false)}
                            >
                                <span className="sidebar-icon-wrap"><List size={18} strokeWidth={2} /></span>
                                <span className="sidebar-label">All Items</span>
                                <span className="sidebar-active-indicator"></span>
                            </NavLink>

                            {/* Orders Dropdown Parent */}
                            <div className={`sidebar-dropdown ${isMobileOrdersOpen ? 'open' : ''}`}>
                                <div className="sidebar-option dropdown-trigger" onClick={toggleMobileOrders}>
                                    <span className="sidebar-icon-wrap"><ShoppingCart size={18} strokeWidth={2} /></span>
                                    <span className="sidebar-label">Orders</span>
                                    <ChevronDown size={14} className={`dropdown-chevron ${isMobileOrdersOpen ? 'rotate' : ''}`} />
                                </div>
                                
                                <div className="sidebar-sub-options">
                                    <NavLink 
                                        to="/order" 
                                        className={({ isActive }) => `sub-option${isActive ? ' active' : ''}`}
                                        onClick={() => setIsSidebarOpen(false)}
                                    >
                                        <span className="sub-dot"></span>
                                        <span>All Orders</span>
                                    </NavLink>
                                    <NavLink 
                                        to="/orders/processing" 
                                        className={({ isActive }) => `sub-option${isActive ? ' active' : ''}`}
                                        onClick={() => setIsSidebarOpen(false)}
                                    >
                                        <Clock size={14} />
                                        <span>Processing</span>
                                    </NavLink>
                                    <NavLink 
                                        to="/orders/out-for-delivery" 
                                        className={({ isActive }) => `sub-option${isActive ? ' active' : ''}`}
                                        onClick={() => setIsSidebarOpen(false)}
                                    >
                                        <Truck size={14} />
                                        <span>Out for Delivery</span>
                                    </NavLink>
                                    <NavLink 
                                        to="/orders/delivered" 
                                        className={({ isActive }) => `sub-option${isActive ? ' active' : ''}`}
                                        onClick={() => setIsSidebarOpen(false)}
                                    >
                                        <CheckCircle2 size={14} />
                                        <span>Delivered</span>
                                    </NavLink>
                                    <NavLink 
                                        to="/orders/cancelled" 
                                        className={({ isActive }) => `sub-option${isActive ? ' active' : ''}`}
                                        onClick={() => setIsSidebarOpen(false)}
                                    >
                                        <XCircle size={14} />
                                        <span>Cancelled</span>
                                    </NavLink>
                                </div>
                            </div>
                        </nav>

                        <div className="sidebar-footer">
                            <button className="sidebar-logout-card" onClick={() => {
                                localStorage.removeItem('adminToken');
                                window.location.href = '/'; 
                            }}>
                                <LogOut size={18} className="logout-card-icon" />
                                <div className="logout-card-text">
                                    <span className="logout-title">Logout</span>
                                    <span className="logout-sub">Exit session</span>
                                </div>
                            </button>
                        </div>
                    </div>
                </>
            , document.body)}
        </>
    );
};

export default Navbar;