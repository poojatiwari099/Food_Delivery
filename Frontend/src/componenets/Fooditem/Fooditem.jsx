import React, { useContext } from "react";
import "./Fooditem.css";
import assets from "../../assets/assets";
import { StoreContext } from "../../context/storeContext";
import { useNavigate } from "react-router-dom";
import { WishlistContext } from "../../context/WishlistContext";
import { Heart } from "lucide-react";


const Fooditem = ({ id, name, price, description, image }) => {
  const { cartItems, addToCart, removeFromCart, url } =
    useContext(StoreContext);
  const { addToWishlist, removeFromWishlist, isInWishlist } = useContext(WishlistContext);
  const navigate = useNavigate();

  const isFavorite = isInWishlist(id);

  const toggleWishlist = (e) => {
    e.stopPropagation();
    if (isFavorite) {
      removeFromWishlist(id);
    } else {
      addToWishlist({ _id: id, name, price, description, image });
    }
  };

  return (
    <div className="food-item">
      <div className="food-item-img-container">
        <img 
          className="food-item-image" 
          src={url + "/images/" + image} 
          alt="" 
          onClick={() => navigate(`/product/${id}`)}
          style={{cursor: 'pointer'}}
        />
        <div className="food-item-wishlist-icon" onClick={toggleWishlist}>
          <Heart size={20} fill={isFavorite ? "tomato" : "none"} color={isFavorite ? "tomato" : "white"} />
        </div>

        {!cartItems[id] && !cartItems[`${id}_small_`] ? (
          <img
            className="add"
            onClick={() => addToCart(id)}
            src={assets.circle_plus}
            alt=""
          />
        ) : (
          <div className="food-item-counter">
            <img
              onClick={() => removeFromCart(cartItems[id] ? id : `${id}_small_`)}
              src={assets.badge_minus}
              alt=""
            />
            <p>
              {typeof cartItems[id] === 'object' 
                ? cartItems[id].quantity 
                : (cartItems[id] || cartItems[`${id}_small_`]?.quantity || 0)}
            </p>
            <img
              onClick={() => addToCart(id)}
              src={assets.circle_plus}
              alt=""
            />
          </div>
        )}
      </div>
      <div className="food-item-info" onClick={() => navigate(`/product/${id}`)} style={{cursor: 'pointer'}}>
        <div className="food-item-name-rating">
          <p>{name}</p>
          <img src={assets.star} alt="" />
        </div>
        <p className="food-item-desc">{description}</p>
        <p className="food-item-price">₹{price}</p>
      </div>
    </div>
  );
};

export default Fooditem;
