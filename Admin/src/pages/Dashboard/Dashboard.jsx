import React, { useState, useEffect } from 'react'
import './Dashboard.css'
import axios from 'axios'
import { toast } from 'react-toastify'
import {
  IndianRupee,
  ShoppingBag,
  UtensilsCrossed,
  Users,
  Clock,
  Truck,
  CheckCircle2,
  XCircle,
  ArrowRight,
  TrendingUp,
  RefreshCw
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const StatCard = ({ label, value, icon: Icon, colorClass, prefix = '' }) => (
  <div className={`stat-card ${colorClass}`}>
    <div className="stat-card-top">
      <div className="stat-icon-wrap">
        <Icon size={22} strokeWidth={1.8} />
      </div>
      <span className="stat-trend">
        <TrendingUp size={12} /> +12%
      </span>
    </div>
    <div className="stat-card-bottom">
      <p className="stat-label">{label}</p>
      <h3 className="stat-value">{prefix}{typeof value === 'number' ? value.toLocaleString() : value}</h3>
    </div>
  </div>
)

const StatusPill = ({ label, count, colorClass, icon: Icon, onClick }) => (
  <div className={`status-pill ${colorClass}`} onClick={onClick} style={{ cursor: 'pointer' }}>
    <div className="status-pill-icon">
      <Icon size={18} />
    </div>
    <div className="status-pill-content">
      <span className="status-pill-label">{label}</span>
      <strong className="status-pill-count">{count}</strong>
    </div>
  </div>
)

const getStatusMeta = (status) => {
  const s = status?.toLowerCase().replace(/\s+/g, '-')
  const map = {
    'food-processing': { cls: 'badge-processing', label: 'Processing' },
    'out-for-delivery': { cls: 'badge-shipping', label: 'Out for Delivery' },
    'delivered': { cls: 'badge-delivered', label: 'Delivered' },
  }
  return map[s] || { cls: 'badge-default', label: status }
}

const Dashboard = ({ url, searchTerm = "" }) => {
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalFoodItems: 0,
    totalUsers: 0,
    statusBreakdown: { processing: 0, outForDelivery: 0, delivered: 0, cancelled: 0 },
    recentOrders: []
  })
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)

  const fetchStats = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem("adminToken")
      if (!token) {
        toast.error("Please login as admin to view dashboard stats.")
        navigate("/")
        return
      }

      const response = await axios.get(`${url}/api/order/stats`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.data.success) {
        setStats(response.data.stats)
      } else {
        toast.error(response.data.message || "Error fetching stats")
      }
    } catch (error) {
      console.error(error)
      if (error.response?.status === 401) {
        localStorage.removeItem("adminToken")
        toast.error("Session expired. Please login again.")
        navigate("/")
      } else {
        toast.error("Network error")
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchStats() }, [])

  return (
    <div className='dashboard'>
      {/* Header */}
      <div className="dashboard-header">
        <div className="dashboard-header-left">
          {/* <p className="dashboard-greeting">Good Evening 👋</p> */}
          <h1>Dashboard Overview</h1>
          <p className="dashboard-sub">Here's what's happening with your food delivery business today.</p>
        </div>
        <button className="refresh-btn" onClick={fetchStats} disabled={loading}>
          <RefreshCw size={15} className={loading ? 'spin' : ''} />
          Refresh
        </button>
      </div>

      {/* Stat Cards */}
      <div className="stat-cards-grid">
        <StatCard label="Total Revenue"   value={stats.totalRevenue}    icon={IndianRupee}     colorClass="card-green"  prefix="₹" />
        <StatCard label="Total Orders"    value={stats.totalOrders}     icon={ShoppingBag}     colorClass="card-blue"              />
        <StatCard label="Food Items"      value={stats.totalFoodItems}  icon={UtensilsCrossed} colorClass="card-amber"             />
        <StatCard label="Customers"       value={stats.totalUsers}      icon={Users}           colorClass="card-purple"            />
      </div>

      {/* Order Status */}
      <div className="section-title-row">
        {/* <h2 className="section-title">Order Status</h2> */}
      </div>
      <div className="status-pills-row">
        <StatusPill label="Food Processing"  count={stats.statusBreakdown.processing}   colorClass="pill-amber"  icon={Clock}        onClick={() => navigate('/orders/processing')} />
        <StatusPill label="Out for Delivery" count={stats.statusBreakdown.outForDelivery} colorClass="pill-cyan"  icon={Truck}        onClick={() => navigate('/orders/out-for-delivery')} />
        <StatusPill label="Delivered"        count={stats.statusBreakdown.delivered}    colorClass="pill-green" icon={CheckCircle2} onClick={() => navigate('/orders/delivered')} />
        <StatusPill label="Cancelled"        count={stats.statusBreakdown.cancelled}    colorClass="pill-red"   icon={XCircle}      onClick={() => navigate('/orders/cancelled')} />
      </div>

      {/* Recent Orders Table */}
      <div className="dashboard-recent">
        <div className="recent-header">
          <div>
            <h2>Recent Orders</h2>
            <p>Latest transactions from your customers</p>
          </div>
          <button className="view-all-btn" onClick={() => window.location.href = '/order'}>
            View All <ArrowRight size={14} />
          </button>
        </div>

        <div className="recent-table-container">
          {loading ? (
            <div className="table-loading">
              <div className="spinner"></div>
              <span>Loading orders...</span>
            </div>
          ) : (
            <table className="recent-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {(searchTerm 
                  ? stats.recentOrders.filter(order => {
                      const term = searchTerm.toLowerCase();
                      const customerName = (order.address.firstName + " " + order.address.lastName).toLowerCase();
                      const orderId = order._id.toLowerCase();
                      return customerName.includes(term) || orderId.includes(term);
                    })
                  : stats.recentOrders
                ).length > 0 ? (
                  (searchTerm 
                    ? stats.recentOrders.filter(order => {
                        const term = searchTerm.toLowerCase();
                        const customerName = (order.address.firstName + " " + order.address.lastName).toLowerCase();
                        const orderId = order._id.toLowerCase();
                        return customerName.includes(term) || orderId.includes(term);
                      })
                    : stats.recentOrders
                  ).map((order, index) => {
                    const { cls, label } = getStatusMeta(order.status)
                    return (
                      <tr key={index} className="table-row">
                        <td>
                          <span className="order-id">#{order._id.slice(-6).toUpperCase()}</span>
                        </td>
                        <td>
                          <div className="customer-cell">
                            <div className="customer-avatar">
                              {order.address.firstName?.[0]?.toUpperCase()}
                            </div>
                            <span>{order.address.firstName} {order.address.lastName}</span>
                          </div>
                        </td>
                        <td><span className="items-count">{order.items.length} item{order.items.length > 1 ? 's' : ''}</span></td>
                        <td><span className="amount-cell">₹{order.amount.toLocaleString()}</span></td>
                        <td><span className={`status-badge ${cls}`}>{label}</span></td>
                      </tr>
                    )
                  })
                ) : (
                  <tr>
                    <td colSpan="5" className="no-data">
                      <ShoppingBag size={32} strokeWidth={1.2} />
                      <span>No recent orders found</span>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
