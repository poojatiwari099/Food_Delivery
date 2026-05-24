import React, { useState, useContext } from 'react'
import axios from 'axios'
import { StoreContext } from '../../context/storeContext'
import { toast } from 'react-toastify'

const Settings = () => {
  const { url, token } = useContext(StoreContext)
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  const [notifications, setNotifications] = useState(true)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleUpdatePassword = async (e) => {
    e.preventDefault()

    if (!formData.currentPassword || !formData.newPassword || !formData.confirmPassword) {
      return toast.error("Please fill in all password fields")
    }

    if (formData.newPassword !== formData.confirmPassword) {
      return toast.error("New passwords do not match")
    }

    if (formData.newPassword.length < 8) {
      return toast.error("Password must be at least 8 characters long")
    }

    try {
      const response = await axios.put(`${url}/api/user/change-password`, {
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
        confirmPassword: formData.confirmPassword
      }, {
        headers: { token }
      })
      
      if (response.data.success) {
        toast.success(response.data.message || 'Password changed successfully')
        setFormData({ currentPassword: '', newPassword: '', confirmPassword: '' })
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      console.error(error)
      toast.error('Error changing password')
    }
  }

  return (
    <div className="profile-section-card animate-fade-in">
      <div className="section-header">
        <h2>Account Settings</h2>
      </div>

      <div className="settings-container">
        <form onSubmit={handleUpdatePassword} className="settings-form">
          <div className="settings-section">
            <h3>Security</h3>
            <div className="form-group">
              <label>Current Password</label>
              <input
                type="password"
                name="currentPassword"
                value={formData.currentPassword}
                onChange={handleChange}
                placeholder="Enter current password"
                required
              />
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label>New Password</label>
                <input
                  type="password"
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleChange}
                  placeholder="Enter new password (min. 8 characters)"
                  required
                />
              </div>
              <div className="form-group">
                <label>Confirm New Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm new password"
                  required
                />
              </div>
            </div>
          </div>

          <div className="settings-section">
            <h3>Notifications</h3>
            <div className="toggle-row">
              <div className="toggle-info">
                <h4>Push Notifications</h4>
                <p>Receive updates about your orders and special offers.</p>
              </div>
              <div 
                className={`custom-toggle ${notifications ? 'active' : ''}`}
                onClick={() => setNotifications(!notifications)}
              >
                <div className="toggle-knob"></div>
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="save-btn">Update Password</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Settings
