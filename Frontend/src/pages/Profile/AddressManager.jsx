import React, { useState, useEffect, useContext } from 'react'
import axios from 'axios'
import { StoreContext } from '../../context/storeContext'
import { toast } from 'react-toastify'

const AddressManager = () => {
  const { url, token, userData } = useContext(StoreContext)
  const [addresses, setAddresses] = useState([])
  const [isAdding, setIsAdding] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    label: '',
    street: '',
    city: '',
    pincode: '',
    isDefault: false
  })

  const fetchAddresses = async () => {
    try {
      const response = await axios.get(`${url}/api/address/${userData._id}`, {
        headers: { token }
      })
      if (response.data.success) {
        setAddresses(response.data.addresses)
      }
    } catch (error) {
      toast.error('Error fetching addresses')
    }
  }

  useEffect(() => {
    if (userData && token) fetchAddresses()
  }, [userData, token])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      let response
      if (editingId) {
        response = await axios.put(`${url}/api/address/${editingId}`, formData, {
          headers: { token }
        })
      } else {
        response = await axios.post(`${url}/api/address/add`, formData, {
          headers: { token }
        })
      }

      if (response.data.success) {
        toast.success(editingId ? 'Address updated' : 'Address added')
        setIsAdding(false)
        setEditingId(null)
        setFormData({ label: '', street: '', city: '', pincode: '', isDefault: false })
        fetchAddresses()
      }
    } catch (error) {
      toast.error('Error saving address')
    }
  }

  const handleEdit = (addr) => {
    setFormData({
      label: addr.label,
      street: addr.street,
      city: addr.city,
      pincode: addr.pincode,
      isDefault: addr.isDefault
    })
    setEditingId(addr._id)
    setIsAdding(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Delete this address?')) {
      try {
        const response = await axios.delete(`${url}/api/address/${id}`, {
          headers: { token }
        })
        if (response.data.success) {
          toast.success('Address deleted')
          fetchAddresses()
        }
      } catch (error) {
        toast.error('Error deleting address')
      }
    }
  }

  return (
    <div className="profile-section-card animate-fade-in">
      <div className="section-header">
        <h2>Saved Addresses</h2>
        {!isAdding && (
          <button className="add-btn" onClick={() => setIsAdding(true)}>
            + Add New
          </button>
        )}
      </div>

      {isAdding ? (
        <form onSubmit={handleSubmit} className="address-form">
          <h3>{editingId ? 'Edit Address' : 'Add New Address'}</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Label (e.g. Home, Office)</label>
              <input type="text" name="label" value={formData.label} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Street Address</label>
              <input type="text" name="street" value={formData.street} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>City</label>
              <input type="text" name="city" value={formData.city} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Pincode</label>
              <input type="text" name="pincode" value={formData.pincode} onChange={handleChange} required />
            </div>
            <div className="form-group checkbox-group">
              <label>
                <input type="checkbox" name="isDefault" checked={formData.isDefault} onChange={handleChange} />
                Set as default address
              </label>
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="save-btn">Save Address</button>
            <button type="button" className="cancel-btn" onClick={() => { setIsAdding(false); setEditingId(null); }}>Cancel</button>
          </div>
        </form>
      ) : (
        <div className="address-list">
          {addresses.length === 0 ? (
            <p className="empty-msg">No saved addresses.</p>
          ) : (
            addresses.map((addr) => (
              <div key={addr._id} className={`address-card ${addr.isDefault ? 'default' : ''}`}>
                <div className="address-info">
                  <div className="address-label">
                    {addr.label} {addr.isDefault && <span className="default-tag">Default</span>}
                  </div>
                  <p>{addr.street}</p>
                  <p>{addr.city}, {addr.pincode}</p>
                </div>
                <div className="address-actions">
                  <button onClick={() => handleEdit(addr)}>Edit</button>
                  <button onClick={() => handleDelete(addr._id)}>Delete</button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}

export default AddressManager
