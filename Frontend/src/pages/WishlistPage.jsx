import React, { useContext } from "react";
import "./WishlistPage.css";
import { WishlistContext } from "../context/WishlistContext";
import Fooditem from "../componenets/Fooditem/Fooditem";
import { HeartOff, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";

const WishlistPage = () => {
    const { wishlistItems, removeFromWishlist } = useContext(WishlistContext);
    const navigate = useNavigate();

    return (
        <div className="wishlist-page">
            <div className="wishlist-header">
                <h1>My Wishlist</h1>
                <p>Saved items for later</p>
            </div>

            {wishlistItems.length === 0 ? (
                <div className="empty-wishlist">
                    <HeartOff size={80} color="#ccc" />
                    <h2>Your wishlist is empty</h2>
                    <p>Looks like you haven't added anything to your wishlist yet.</p>
                    <button onClick={() => navigate("/")}>Explore Menu</button>
                </div>
            ) : (
                <div className="wishlist-grid">
                    {wishlistItems.map((item) => (
                        <div key={item.productId} className="wishlist-item-wrapper">
                            <Fooditem 
                                id={item.productId}
                                name={item.name}
                                price={item.price}
                                description={item.description}
                                image={item.image}
                            />
                            <div className="wishlist-actions">
                                <button className="remove-btn" onClick={() => removeFromWishlist(item.productId)}>
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default WishlistPage;
