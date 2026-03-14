import React, { useContext, useState } from "react";
import "./Navbar.css";
import {assests } from "../../assets/assets";
import {Link} from "react-router-dom"
import { StoreContext } from "../../context/storeContext";

const Navbar = ({setShowLogin}) => {
  const [menu, setMenu] = useState("home");
  const {getTotalCartAmount} = useContext(StoreContext);

  return (
    <div className="navbar">
     <Link to="/"><img src={assests .logo} alt="logo" className="logo" /></Link> 

      <ul className="navbar-menu">
  <li
    className={menu === "home" ? "active" : ""}
    onClick={() => setMenu("home")}
  >
    <Link to="/">Home</Link>
  </li>

  <li
    className={menu === "menu" ? "active" : ""}
    onClick={() => setMenu("menu")}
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
    <a href="#footer">Contact</a>
  </li>
</ul>

      <div className="navbar-right">
        <img src={assests.search} alt="search" />

        <div className="navbar-search-icon">
          <Link to="/cart"><img src={assests.shopping_cart} alt="cart" /></Link>
          <div className={getTotalCartAmount()===0?"":"dot"}></div>
        </div>

        <button onClick={()=> setShowLogin (true)}>Sign In</button>
      </div>
    </div>
  );
};

export default Navbar;
