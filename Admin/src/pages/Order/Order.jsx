import React, { useEffect, useState } from "react";
import "./Order.css";
import axios from "axios";
import { toast } from "react-toastify";
import { Package, MapPin, Phone, ShoppingCart, Clock, CheckCircle2, Truck, XCircle } from 'lucide-react';
import { assets } from "../../assets/assets";

const Orders = ({ url, filterStatus, title = "Order Management", subtext = "Track and manage incoming customer orders", searchTerm = "" }) => {
  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
    try {
      const response = await axios.get(url + "/api/order/list");
      if (response.data.success) {
        setOrders(response.data.data);
      } else {
        toast.error("Error");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  const statusHandler = async (orderId, event) => {
    const response = await axios.post(url + "/api/order/status", {
       orderId,
      status: event.target.value
    })
    if(response.data.success){
      await fetchAllOrders();
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, [url]);

  let finalOrders = filterStatus 
    ? orders.filter(order => order.status.toLowerCase() === filterStatus.toLowerCase())
    : orders;

  if (searchTerm) {
    const term = searchTerm.toLowerCase();
    finalOrders = finalOrders.filter(order => {
      const customerName = (order.address.firstName + " " + order.address.lastName).toLowerCase();
      const orderId = order._id.toLowerCase();
      const itemNames = order.items.map(i => i.name.toLowerCase()).join(" ");
      return customerName.includes(term) || orderId.includes(term) || itemNames.includes(term);
    });
  }

  return (
    <div className='order-page'>
      <div className="order-header">
        <div className="order-header-left">
          <h1>{title}</h1>
          <p className="order-subtext">{subtext}</p>
        </div>
      </div>

      <div className="order-list">
        {finalOrders.length > 0 ? (
          finalOrders.map((order, index) => (
            <div key={index} className="order-card">
              <div className="order-card-icon">
                <Package size={24} />
              </div>
              
              <div className="order-details">
                <div className="order-items-box">
                  <h4 className="details-label">Items</h4>
                  <p className="order-item-food">
                    {order.items?.map((item, idx) => (
                      <span key={idx}>
                        {item.name} x {item.quantity}
                        {idx !== order.items.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </p>
                </div>

                <div className="order-customer-box">
                  <h4 className="details-label">Customer</h4>
                  <p className="customer-name">{order.address.firstName + " " + order.address.lastName}</p>
                  <div className="customer-address">
                    <MapPin size={14} />
                    <span>
                      {order.address.street}, {order.address.city}, {order.address.state}, {order.address.Country} - {order.address.zipcode}
                    </span>
                  </div>
                  <div className="customer-phone">
                    <Phone size={14} />
                    <span>{order.address.phone}</span>
                  </div>
                </div>

                <div className="order-summary-box">
                  <div className="summary-item">
                    <ShoppingCart size={16} />
                    <span>{order.items.length} Items</span>
                  </div>
                  <div className="summary-total">
                    ₹{order.amount.toLocaleString()}
                  </div>
                </div>

                <div className="order-status-box">
                  <div className="status-select-wrap">
                    <select 
                      onChange={(event) => statusHandler(order._id, event)} 
                      value={order.status}
                      className={`status-select ${order.status.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <option value="Food Processing">Food Processing</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-orders">
            <Package size={64} />
            <h2>No {filterStatus || ''} orders found</h2>
            <p>Check back later for new customer orders</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;