import React, { useState, useEffect, useContext } from 'react'
import axios from 'axios'
import { StoreContext } from '../../context/storeContext'
import { toast } from 'react-toastify'
import assets from '../../assets/assets'
import { Package, Clock, CookingPot, Truck, CheckCircle, ArrowRight, ClipboardList } from 'lucide-react'
import './Profile.css'

const Dashboard = ({ setActiveSection }) => {
  const { url, token, userData } = useContext(StoreContext)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchOrders = async () => {
    try {
      const response = await axios.post(`${url}/api/order/userorders`, {}, {
        headers: { token }
      })
      if (response.data.success) {
        setOrders(response.data.orders.reverse())
      }
      setLoading(false)
    } catch (error) {
      toast.error('Error fetching dashboard data')
      setLoading(false)
    }
  }

  useEffect(() => {
    if (token) fetchOrders()
  }, [token])

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status.trim() === 'Food Processing').length,
    processing: orders.filter(o => o.status.trim() === 'Out for delivery').length,
    completed: orders.filter(o => o.status.trim() === 'Delivered').length
  }

  if (loading) return <div className="loader"></div>

  return (
    <div className="profile-section-card animate-fade-in">
      <div className="section-header">
        <h2>Dashboard Overview</h2>
        <p className="welcome-msg">Hello, {userData?.name}! Here's what's happening with your orders.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card total">
          <div className="stat-icon">
            <Package size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.total}</h3>
            <p>Total Orders</p>
          </div>
        </div>
        <div className="stat-card pending">
          <div className="stat-icon">
            <ClipboardList size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.pending}</h3>
            <p>Pending Orders</p>
          </div>
        </div>
        <div className="stat-card processing">
          <div className="stat-icon">
            <Truck size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.processing}</h3>
            <p>Out for Delivery</p>
          </div>
        </div>
        <div className="stat-card completed">
          <div className="stat-icon">
            <CheckCircle size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.completed}</h3>
            <p>Completed</p>
          </div>
        </div>
      </div>

      <div className="recent-orders-section">
        <div className="recent-orders-section-header">
          <h3>Recent Orders</h3>
          <button className="view-all-btn" onClick={() => setActiveSection('orders')}>
            View All <ArrowRight size={16} />
          </button>
        </div>
        <div className="recent-orders-table-wrapper">
          <table className="recent-orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Date</th>
                <th>Items</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 5).map((order) => (
                <tr key={order._id}>
                  <td className="order-id-cell">#{order._id.slice(-6)}</td>
                  <td>{new Date(order.date).toLocaleDateString()}</td>
                  <td className="items-cell">
                    {order.items.map(item => item.name).join(', ')}
                  </td>
                  <td className="amount-cell">₹{order.amount}</td>
                  <td>
                    <span className={`status-badge ${order.status.trim().toLowerCase().replace(/\s+/g, '-')}`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty-table-msg">No orders yet. Start ordering today!</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
