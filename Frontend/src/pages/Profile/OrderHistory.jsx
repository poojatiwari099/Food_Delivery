import React, { useState, useEffect, useContext } from 'react'
import axios from 'axios'
import { StoreContext } from '../../context/storeContext'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import assets from '../../assets/assets'

const OrderHistory = () => {
  const { url, token, food_list, addToCart } = useContext(StoreContext)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedOrder, setSelectedOrder] = useState(null)
  const navigate = useNavigate()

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
      toast.error('Error fetching orders')
      setLoading(false)
    }
  }

  useEffect(() => {
    if (token) fetchOrders()
  }, [token])

  const handleReorder = async (orderItems) => {
    try {
      for (const item of orderItems) {
        await addToCart(item._id, item.size || "small", item.toppings || []);
      }
      toast.success("Items added to cart");
      navigate('/cart');
    } catch (error) {
      toast.error("Error reordering items");
    }
  }

  const handleViewDetails = (order) => {
    setSelectedOrder(order)
  }

  const handleCloseModal = () => {
    setSelectedOrder(null)
  }

  const handleCancel = async (orderId) => {
    if (window.confirm("Are you sure you want to cancel this order?")) {
      try {
        const response = await axios.post(`${url}/api/order/cancel`, { orderId }, {
          headers: { token }
        })
        if (response.data.success) {
          toast.success("Order cancelled")
          fetchOrders()
        } else {
          toast.error(response.data.message)
        }
      } catch (error) {
        toast.error("Error cancelling order")
      }
    }
  }

  const getStatusColor = (status) => {
    switch (status.trim()) {
      case 'Food Processing': return '#d97706';
      case 'Out for delivery': return '#0284c7';
      case 'Delivered': return '#059669';
      case 'Cancelled': return '#dc2626';
      default: return '#636e72';
    }
  }

  if (loading) return <div className="loader"></div>

  return (
    <div className="profile-section-card animate-fade-in">
      <div className="section-header">
        <h2>Order History</h2>
      </div>

      <div className="orders-container">
        {orders.length === 0 ? (
          <p className="empty-msg">No orders found.</p>
        ) : (
          orders.map((order, index) => (
            <div key={index} className="order-item-card">
              <div className="order-header">
                <div className="order-img-list">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="order-img-container">
                      <img 
                        src={item.image ? `${url}/images/${item.image}` : assets.parcel_icon} 
                        alt="" 
                        className="order-main-img"
                      />
                    </div>
                  ))}
                </div>
                <div className="order-meta">
                  <p className="order-id">Order ID: {order._id}</p>
                  <p className="order-date">{new Date(order.date).toLocaleDateString()}</p>
                </div>
                <div className="order-status" style={{ color: getStatusColor(order.status) }}>
                  ● {order.status}
                </div>
              </div>

              <div className="order-products">
                {order.items.map((item, idx) => (
                  <span key={idx}>
                    {item.name} x {item.quantity}
                    {idx < order.items.length - 1 ? ', ' : ''}
                  </span>
                ))}
              </div>

              <div className="order-footer">
                <p className="order-amount">₹{order.amount}.00</p>
                <div className="order-actions">
                  {order.status.trim() === 'Food Processing' && (
                    <button className="cancel-order-btn" onClick={() => handleCancel(order._id)}>Cancel Order</button>
                  )}
                  <button className="reorder-btn" onClick={() => handleReorder(order.items)}>Reorder</button>
                  <button className="details-btn" onClick={() => handleViewDetails(order)}>View Details</button>
                </div>
              </div>
              <div className="order-payment-status">
                Payment: <span className={order.payment ? 'paid' : 'unpaid'}>{order.payment ? 'Success' : 'Pending'}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {selectedOrder && (
        <div className="order-details-modal">
          <div className="modal-content animate-fade-in">
            <div className="modal-header">
              <h3>Order Details</h3>
              <button className="close-btn" onClick={handleCloseModal}>&times;</button>
            </div>
            <div className="modal-body">
              <div className="details-section">
                <h4>Order Information</h4>
                <p><strong>ID:</strong> #{selectedOrder._id}</p>
                <p><strong>Date:</strong> {new Date(selectedOrder.date).toLocaleString()}</p>
                <p><strong>Status:</strong> {selectedOrder.status}</p>
              </div>
              <div className="details-section">
                <h4>Items</h4>
                <div className="modal-items-list">
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="modal-item">
                      <img src={url + "/images/" + item.image} alt="" />
                      <div className="modal-item-info">
                        <p className="item-name">{item.name}</p>
                        <p className="item-qty">{item.size} x {item.quantity}</p>
                      </div>
                      <p className="item-price">₹{item.price * item.quantity}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="details-section">
                <h4>Delivery Address</h4>
                <p>{selectedOrder.address.firstName} {selectedOrder.address.lastName}</p>
                <p>{selectedOrder.address.street}</p>
                <p>{selectedOrder.address.city}, {selectedOrder.address.state} - {selectedOrder.address.zipcode}</p>
                <p>Phone: {selectedOrder.address.phone}</p>
              </div>
              <div className="modal-footer">
                <div className="total-row">
                  <span>Subtotal:</span>
                  <span>₹{selectedOrder.amount - 20}</span>
                </div>
                <div className="total-row">
                  <span>Delivery Fee:</span>
                  <span>₹20</span>
                </div>
                <div className="total-row grand-total">
                  <span>Total Amount:</span>
                  <span>₹{selectedOrder.amount}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default OrderHistory
