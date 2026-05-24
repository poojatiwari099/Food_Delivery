import React from 'react';
import './OrderCard.css';

const OrderCard = ({ order }) => {
    return (
        <div className="order-card">
            <div className="order-main-info">
                <div className="order-img-placeholder">🍕</div>
                <div className="order-details">
                    <h4>{order.foodName}</h4>
                    <p className="order-date">{order.date}</p>
                </div>
            </div>
            <div className="order-status-price">
                <span className={`status-badge ${order.status.toLowerCase()}`}>
                    {order.status}
                </span>
                <p className="order-price">₹{order.price}</p>
            </div>
        </div>
    );
};

export default OrderCard;
