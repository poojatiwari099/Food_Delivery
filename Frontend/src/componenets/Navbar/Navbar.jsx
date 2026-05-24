import React, { useContext, useState } from "react";
import { createPortal } from "react-dom";
import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/storeContext";
import assets from "../../assets/assets";

import { WishlistContext } from "../../context/WishlistContext";
import { Heart } from "lucide-react";

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("home");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const { getTotalCartAmount, getCartCount, token, setToken, search, setSearch, userData, url, setCategory } = useContext(StoreContext);
  const { wishlistItems } = useContext(WishlistContext);
  const [showSearch, setShowSearch] = useState(false);

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    navigate("/");
  };

  return (
    <>
      <div className="navbar">
        <div className="navbar-left">
          <button className="hamburger-btn" onClick={() => setIsSidebarOpen(true)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="4" width="18" height="2.5" rx="1.25" fill="#007a5c" />
              <rect x="3" y="9.5" width="13" height="2.5" rx="1.25" fill="#007a5c" />
              <rect x="3" y="15" width="18" height="2.5" rx="1.25" fill="#007a5c" />
              <rect x="3" y="20.5" width="13" height="2.5" rx="1.25" fill="#007a5c" />
            </svg>
          </button>
          <Link to="/">
            <img src={assets.logo} alt="logo" className="logo" />
          </Link>
        </div>

        <ul className="navbar-menu">
          <li
            className={menu === "home" ? "active" : ""}
            onClick={() => setMenu("home")}
          >
            <Link to="/">Home</Link>
          </li>

          <li
            className={menu === "menu" ? "active" : ""}
            onClick={() => {
              setMenu("menu");
              setCategory("All");
            }}
          >
            <a href="#explore-menu">Menu</a>
          </li>

          <li
            className={menu === "mobile-app" ? "active" : ""}
            onClick={() => setMenu("mobile-app")}
          >
            <a href="#app-download">Mobile App</a>
          </li>

          <li
            className={menu === "contact-us" ? "active" : ""}
            onClick={() => setMenu("contact-us")}
          >
            <Link to="/contact">Contact</Link>
          </li>
        </ul>

        <div className="navbar-right">
          <div className={`navbar-search-container ${showSearch ? "active" : ""}`}>
            <img 
              src={assets.search} 
              alt="search" 
              onClick={() => setShowSearch(!showSearch)} 
            />
            {showSearch && (
              <input 
                type="text" 
                placeholder="Search food..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                autoFocus
              />
            )}
          </div>

          <div className="navbar-search-icon">
            <Link to="/wishlist">
              <Heart size={24} className="navbar-wishlist-icon" />
            </Link>
            {wishlistItems.length > 0 && <div className="cart-count">{wishlistItems.length}</div>}
          </div>

          <div className="navbar-search-icon">
            <Link to="/cart">
              <img src={assets.shopping_cart} alt="cart" />
            </Link>
            {getCartCount() > 0 && <div className="cart-count">{getCartCount()}</div>}
          </div>


          {!token ? (
            <button onClick={() => setShowLogin(true)}>Sign In</button>
          ) : (
            <div className="navbar-profile" onClick={() => navigate("/profile")}>
              <img src={userData && userData.image ? `${url}/images/${userData.image}` : assets.profile_image} alt="" />
            </div>
          )}
        </div>
      </div>

      {createPortal(
        <>
          {/* Mobile Sidebar Overlay */}
          <div 
            className={`sidebar-overlay ${isSidebarOpen ? "open" : ""}`} 
            onClick={() => setIsSidebarOpen(false)}
          ></div>

          {/* Mobile Sidebar */}
          <div className={`mobile-sidebar ${isSidebarOpen ? "open" : ""}`}>
            <div className="sidebar-header">
              <img src={assets.logo} alt="logo" className="sidebar-logo" />
              <button className="sidebar-close" onClick={() => setIsSidebarOpen(false)}>
                &times;
              </button>
            </div>

            <ul className="nav-sidebar-menu">
              <li
                className={menu === "home" ? "active" : ""}
                onClick={() => {
                  setMenu("home");
                  setIsSidebarOpen(false);
                }}
              >
                <Link to="/">Home</Link>
              </li>

              <li
                className={menu === "menu" ? "active" : ""}
                onClick={() => {
                  setMenu("menu");
                  setCategory("All");
                  setIsSidebarOpen(false);
                }}
              >
                <a href="#explore-menu">Menu</a>
              </li>

              <li
                className={menu === "mobile-app" ? "active" : ""}
                onClick={() => {
                  setMenu("mobile-app");
                  setIsSidebarOpen(false);
                }}
              >
                <a href="#app-download">Mobile App</a>
              </li>

              <li
                className={menu === "contact-us" ? "active" : ""}
                onClick={() => {
                  setMenu("contact-us");
                  setIsSidebarOpen(false);
                }}
              >
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>
        </>,
        document.body
      )}
    </>
  );
};

export default Navbar;
