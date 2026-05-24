import React, { useState, useEffect, useContext } from 'react'
import axios from 'axios'
import { StoreContext } from '../../context/storeContext'
import { toast } from 'react-toastify'
import assets from '../../assets/assets'
import { Camera } from 'lucide-react'

const ProfileForm = () => {
  const { url, token, userData, fetchUserData } = useContext(StoreContext)
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    image: ''
  })

  useEffect(() => {
    if (userData) {
      setFormData({
        name: userData.name || '',
        email: userData.email || '',
        phone: userData.phone || '',
        address: userData.address || '',
        city: userData.city || '',
        pincode: userData.pincode || '',
        image: userData.image || ''
      })
    }
  }, [userData])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleImageChange = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    const imageFormData = new FormData()
    imageFormData.append('image', file)

    try {
      const response = await axios.post(`${url}/api/user/update-image`, imageFormData, {
        headers: { token }
      })
      if (response.data.success) {
        toast.success('Profile image updated')
        fetchUserData(token)
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      toast.error('Error updating image')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await axios.post(`${url}/api/user/update`, formData, {
        headers: { token }
      })
      if (response.data.success) {
        toast.success('Profile updated successfully')
        setIsEditing(false)
        fetchUserData(token)
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      toast.error('Error updating profile')
    }
  }

  return (
    <div className="profile-section-card animate-fade-in">
      <div className="section-header">
        <h2>Personal Information</h2>
        {!isEditing && (
          <button className="edit-btn" onClick={() => setIsEditing(true)}>
            Edit Profile
          </button>
        )}
      </div>

      <div className="profile-details-grid">
        <div className={`profile-image-container ${isEditing ? 'editing' : ''}`}>
          <img
            src={formData.image ? `${url}/images/${formData.image}` : assets.profile_image}
            alt="Profile"
            className="profile-large-img"
          />
          {isEditing && (
            <div className="image-upload-overlay">
              <label htmlFor="profile-upload" className="camera-icon-label">
                <Camera size={30} color="white" />
              </label>
              <input
                type="file"
                id="profile-upload"
                hidden
                onChange={handleImageChange}
                accept="image/*"
              />
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="profile-form">
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Full Name"
                required
              />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                disabled={true} // Email usually not editable here for security
                placeholder="Email"
              />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Phone Number"
              />
            </div>
            <div className="form-group">
              <label>Street Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Address"
              />
            </div>
            <div className="form-group">
              <label>City</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="City"
              />
            </div>
            <div className="form-group">
              <label>Pincode</label>
              <input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Pincode"
              />
            </div>
          </div>

          {isEditing && (
            <div className="form-actions">
              <button type="submit" className="save-btn">
                Save Changes
              </button>
              <button
                type="button"
                className="cancel-btn"
                onClick={() => {
                  setIsEditing(false)
                  fetchUserData(token) // Reset to original
                }}
              >
                Cancel
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}

export default ProfileForm
