import React from 'react';
import './AddressCard.css';

const AddressCard = ({ address, onEdit, onDelete }) => {
    return (
        <div className="address-card">
            <div className="address-info">
                <span className="address-type">{address.type}</span>
                <p className="address-text">{address.text}</p>
            </div>
            <div className="address-actions">
                <button className="addr-edit-btn" onClick={() => onEdit(address)}>Edit</button>
                <button className="addr-delete-btn" onClick={() => onDelete(address.id)}>Delete</button>
            </div>
        </div>
    );
};

export default AddressCard;
