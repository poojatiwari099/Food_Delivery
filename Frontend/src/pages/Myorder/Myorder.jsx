import React, { useEffect, useState } from "react";
import "./Myorder.css";
import { useContext } from "react";
import { StoreContext } from "../../context/storeContext";
import assets from "../../assets/assets";
import axios from "axios";

const Myorder = () => {
  const [data, setData] = useState([]);
  const { url, token } = useContext(StoreContext);

  const fetchOrders = async () => {
    const response = await axios.post(
      url + "/api/order/userorders",
      {},
      { headers: { token } },
    );
    if (response.data.success) {
      setData(response.data.orders);
    } else {
      console.log("Error:", response.data.message);
    }
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token]);

  return (
    <div className="my-orders">
      <h2>My Orders</h2>

      <div className="container">
        {data.length === 0 ? (
          <p>No orders found</p>
        ) : (
          data.map((order) => {
            return (
              <div key={order._id} className="my-orders-order">
                <img src={assets.parcel_image} alt="" />

                <p>
                  {order.items?.map((item, index) => {
                    if (index === order.items.length - 1) {
                      return item.name + " x " + item.quantity;
                    } else {
                      return item.name + " x " + item.quantity + ", ";
                    }
                  })}
                </p>

                <p>₹{order.amount}</p>
                <p>Items : {order.items?.length}</p>
                <p>
                  <span>&#x25cf;</span><b>{order.status}</b>
                </p>

                <button onClick={fetchOrders}>Track Order</button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Myorder;
