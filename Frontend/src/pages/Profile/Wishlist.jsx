import React, { useContext } from 'react'
import { WishlistContext } from '../../context/WishlistContext'
import { StoreContext } from '../../context/storeContext'
import Fooditem from '../../componenets/Fooditem/Fooditem'
import './Profile.css'

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist } = useContext(WishlistContext)
  const { addToCart, url } = useContext(StoreContext)

  return (
    <div className="profile-section-card animate-fade-in">
      <div className="section-header">
        <h2>My Wishlist</h2>
      </div>

      <div className="wishlist-container">
        {wishlistItems.length === 0 ? (
          <p className="empty-msg">Your wishlist is empty.</p>
        ) : (
          <div className="profile-wishlist-grid">
            {wishlistItems.map((item) => (
              <div key={item.productId} className="wishlist-card-v2">
                <div className="wishlist-card-image">
                  <img src={url + "/images/" + item.image} alt={item.name} />
                  <div 
                    className="wishlist-remove-icon"
                    onClick={() => removeFromWishlist(item.productId)}
                  >
                    &times;
                  </div>
                </div>
                <div className="wishlist-card-info">
                  <div className="wishlist-card-header">
                    <h4>{item.name}</h4>
                    <span className="wishlist-card-price">₹{item.price}</span>
                  </div>
                  <p className="wishlist-card-desc">{item.description}</p>
                  <button 
                    className="wishlist-cart-btn"
                    onClick={() => addToCart(item.productId)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Wishlist
