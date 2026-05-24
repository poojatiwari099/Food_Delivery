import React, { useContext, useEffect, useState, useRef } from 'react';
import './Profile.css';
import { StoreContext } from '../../context/storeContext';
import axios from 'axios';
import assets from '../../assets/assets';
import { useNavigate } from 'react-router-dom';

// Reusable Components
import ProfileCard from '../../componenets/ProfileCard/ProfileCard';
import AddressCard from '../../componenets/AddressCard/AddressCard';
import OrderCard from '../../componenets/OrderCard/OrderCard';
import FavoriteCard from '../../componenets/FavoriteCard/FavoriteCard';
import Modal from '../../componenets/Modal/Modal';

const Profile = () => {
    const { url, token, setToken, userData, setUserData, fetchUserData } = useContext(StoreContext);
    const [activeTab, setActiveTab] = useState('personal');
    const navigate = useNavigate();
    
    // Modal States
    const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
    const [isAddAddressOpen, setIsAddAddressOpen] = useState(false);

    // Dummy Data
    const [addresses, setAddresses] = useState([
        { id: 1, type: 'Home', text: '123, Green Valley, Near City Center, New Delhi' },
        { id: 2, type: 'Office', text: 'Suite 405, Tech Hub, Sector 62, Noida' }
    ]);

    const [orders, setOrders] = useState([
        { id: 1, foodName: 'Paneer Butter Masala', price: 350, status: 'Delivered', date: '24 Apr 2026' },
        { id: 2, foodName: 'Veg Hakka Noodles', price: 180, status: 'Pending', date: '26 Apr 2026' }
    ]);

    const [favorites, setFavorites] = useState([
        { id: 1, name: 'Cheese Pizza', price: 299, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop' },
        { id: 2, name: 'Veg Burger', price: 149, image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=2072&auto=format&fit=crop' }
    ]);

    const [settings, setSettings] = useState({
        notifications: true
    });

    const [editData, setEditData] = useState({ name: "", phone: "", address: "" });

    const fetchProfile = async () => {
        if (token) await fetchUserData(token);
    }

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const formData = new FormData();
        formData.append("image", file);
        try {
            const response = await axios.post(url + "/api/user/update-image", formData, { headers: { token } });
            if (response.data.success) await fetchUserData(token);
        } catch (error) {
            console.error("Error uploading image", error);
        }
    }

    const handleUpdateDetails = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(url + "/api/user/update", editData, { headers: { token } });
            if (response.data.success) {
                await fetchUserData(token);
                setIsEditProfileOpen(false);
            }
        } catch (error) {
            console.error("Error updating details", error);
        }
    }

    const logout = () => {
        localStorage.removeItem("token");
        setToken("");
        navigate("/");
    }

    const deleteAddress = (id) => {
        setAddresses(addresses.filter(addr => addr.id !== id));
    }

    useEffect(() => {
        if (token) {
            fetchProfile();
        } else {
            navigate("/");
        }
    }, [token])

    useEffect(() => {
        if (userData) {
            setEditData({ 
                name: userData.name || "", 
                phone: userData.phone || "", 
                address: userData.address || "" 
            });
        }
    }, [userData])

    if (!userData) {
        return (
            <div className='profile-loading-screen'>
                <div className='pulse-loader'></div>
                <p>Loading your premium experience...</p>
            </div>
        )
    }

    return (
        <div className='profile-modern-view'>
            <div className='profile-layout-container'>
                {/* Sidebar */}
                <div className='profile-sidebar-nav'>
                    <div className='sidebar-header'>
                        <div className='sidebar-img-wrapper'>
                             <img 
                                src={userData.image ? `${url}/images/${userData.image}` : assets.profile_image} 
                                alt="Profile" 
                            />
                        </div>
                        <h3>{userData.name}</h3>
                        <p>{userData.email}</p>
                    </div>
                    
                    <div className='nav-links-grid'>
                        <button className={activeTab === 'personal' ? 'active' : ''} onClick={() => setActiveTab('personal')}>
                            <span>👤</span> Personal Info
                        </button>
                        <button className={activeTab === 'addresses' ? 'active' : ''} onClick={() => setActiveTab('addresses')}>
                            <span>📍</span> Saved Addresses
                        </button>
                        <button className={activeTab === 'orders' ? 'active' : ''} onClick={() => setActiveTab('orders')}>
                            <span>🛍️</span> Order History
                        </button>
                        <button className={activeTab === 'favorites' ? 'active' : ''} onClick={() => setActiveTab('favorites')}>
                            <span>⭐</span> My Favorites
                        </button>
                        <button className={activeTab === 'settings' ? 'active' : ''} onClick={() => setActiveTab('settings')}>
                            <span>⚙️</span> Settings
                        </button>
                    </div>

                    <button className='logout-sidebar-btn' onClick={logout}>
                        <span>🚪</span> Logout Account
                    </button>
                </div>

                {/* Main Content */}
                <div className='profile-main-viewport'>
                    <div className='viewport-header'>
                        <h1>Welcome Back, {userData.name.split(' ')[0]}!</h1>
                        <p>Manage your account, track orders, and customize your food delivery experience with our premium dashboard.</p>
                    </div>

                    {/* Personal Tab */}
                    {activeTab === 'personal' && (
                        <div className='tab-content'>
                            <ProfileCard 
                                user={userData} 
                                onEdit={() => setIsEditProfileOpen(true)} 
                            />
                            
                            <div className='quick-stats'>
                                <div className='stat-item'>
                                    <h4>{orders.length}</h4>
                                    <p>Total Orders</p>
                                </div>
                                <div className='stat-item'>
                                    <h4>{favorites.length}</h4>
                                    <p>Wishlist</p>
                                </div>
                                <div className='stat-item'>
                                    <h4>{addresses.length}</h4>
                                    <p>Locations</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Addresses Tab */}
                    {activeTab === 'addresses' && (
                        <div className='tab-content'>
                            <div className='section-header-flex'>
                                <h3>Managed Addresses</h3>
                                <button className='add-new-btn' onClick={() => setIsAddAddressOpen(true)}>+ New Address</button>
                            </div>
                            <div className='address-list'>
                                {addresses.map(addr => (
                                    <AddressCard 
                                        key={addr.id} 
                                        address={addr} 
                                        onEdit={() => {}} 
                                        onDelete={deleteAddress} 
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Orders Tab */}
                    {activeTab === 'orders' && (
                        <div className='tab-content'>
                            <div className='section-header-flex'>
                                <h3>Order History</h3>
                            </div>
                            <div className='orders-list'>
                                {orders.map(order => (
                                    <OrderCard key={order.id} order={order} />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Favorites Tab */}
                    {activeTab === 'favorites' && (
                        <div className='tab-content'>
                            <div className='section-header-flex'>
                                <h3>Your Favorites</h3>
                            </div>
                            <div className='favorites-grid'>
                                {favorites.map(item => (
                                    <FavoriteCard key={item.id} item={item} />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Settings Tab */}
                    {activeTab === 'settings' && (
                        <div className='tab-content'>
                            <div className='section-header-flex'>
                                <h3>Account Settings</h3>
                            </div>
                            <div className='settings-section-card'>
                                <div className='setting-row'>
                                    <div>
                                        <h4>Push Notifications</h4>
                                        <p>Get real-time updates on your order status and exclusive offers.</p>
                                    </div>
                                    <div 
                                        className={`toggle-switch ${settings.notifications ? 'on' : ''}`}
                                        onClick={() => setSettings({...settings, notifications: !settings.notifications})}
                                    >
                                        <div className='toggle-thumb'></div>
                                    </div>
                                </div>
                                <div className='setting-row'>
                                    <div>
                                        <h4>Two-Step Verification</h4>
                                        <p>Enhance your account security with 2FA.</p>
                                    </div>
                                    <button className='security-btn'>Enable</button>
                                </div>
                                <div className='setting-row'>
                                    <div>
                                        <h4>Change Password</h4>
                                        <p>Regularly update your password to keep your account safe.</p>
                                    </div>
                                    <button className='security-btn'>Update Now</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Modals */}
            <Modal 
                isOpen={isEditProfileOpen} 
                onClose={() => setIsEditProfileOpen(false)} 
                title="Update Profile Details"
            >
                <form className='modal-form' onSubmit={handleUpdateDetails}>
                    <div className='input-group'>
                        <label>Display Name</label>
                        <input 
                            type="text" 
                            value={editData.name} 
                            onChange={(e) => setEditData({...editData, name: e.target.value})}
                            placeholder="Enter full name"
                            required
                        />
                    </div>
                    <div className='input-group'>
                        <label>Phone Number</label>
                        <input 
                            type="text" 
                            value={editData.phone} 
                            onChange={(e) => setEditData({...editData, phone: e.target.value})}
                            placeholder="+91 XXXXX XXXXX"
                            required
                        />
                    </div>
                    <button type="submit" className='modal-submit-btn'>Update Account</button>
                </form>
            </Modal>

            <Modal 
                isOpen={isAddAddressOpen} 
                onClose={() => setIsAddAddressOpen(false)} 
                title="Add Delivery Location"
            >
                <form className='modal-form' onSubmit={(e) => { e.preventDefault(); setIsAddAddressOpen(false); }}>
                    <div className='input-group'>
                        <label>Location Label</label>
                        <input type="text" placeholder="e.g. Home, Office, Gym" required />
                    </div>
                    <div className='input-group'>
                        <label>Street Address</label>
                        <textarea placeholder="Complete address with landmark..." required></textarea>
                    </div>
                    <button type="submit" className='modal-submit-btn'>Save Address</button>
                </form>
            </Modal>
        </div>
    );
};

export default Profile;
