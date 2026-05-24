import React from 'react';
import './ProfileCard.css';

const ProfileCard = ({ user, onEdit }) => {
    return (
        <div className="profile-card">
            <div className="profile-card-header">
                <div className="profile-image-container">
                    <img src={user.image || 'https://via.placeholder.com/150'} alt="Profile" />
                    <div className="profile-image-overlay" onClick={onEdit}>
                        <span>Edit</span>
                    </div>
                </div>
                <div className="profile-basic-info">
                    <h2>{user.name}</h2>
                    <p className="user-email">{user.email}</p>
                    <p className="user-phone">{user.phone}</p>
                </div>
            </div>
            <button className="edit-profile-btn" onClick={onEdit}>Edit Profile</button>
        </div>
    );
};

export default ProfileCard;
