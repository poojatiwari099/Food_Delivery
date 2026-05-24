import React from 'react';
import './FavoriteCard.css';

const FavoriteCard = ({ item }) => {
    return (
        <div className="favorite-card">
            <div className="fav-image">
                <img src={item.image} alt={item.name} />
                <div className="fav-badge">⭐</div>
            </div>
            <div className="fav-info">
                <h4>{item.name}</h4>
                <p>₹{item.price}</p>
            </div>
            <button className="order-again-btn">Order Again</button>
        </div>
    );
};

export default FavoriteCard;
