import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../css/CustomerOrders.css';

const CustomerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  axios.defaults.withCredentials = true;

  useEffect(() => {
    axios.get('http://localhost:3001/api/order/my-orders')
      .then(res => {
        setOrders(res.data.orders || []);
        setLoading(false);
      })
      .catch(err => {
        console.log("FETCH ORDERS ERROR:", err);
        setLoading(false);
      });
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleString();
  };

  const formatPrice = (price) => {
    if (price === undefined || price === null) return "$0.00";
    return `$${price.toFixed(2)}`;
  };

  return (
    <div className="orders-container">
      <h1>My Orders</h1>

      {loading ? (
        <p>Loading your orders...</p>
      ) : orders.length === 0 ? (
        <p className="no-orders">You have no orders yet.</p>
      ) : (
        orders.map(order => (
          <div key={order._id} className="order-card">

            {/* LEFT SIDE */}
            <div className="order-left">
              <p><strong>Order #:</strong> {order.orderNumber}</p>
              <p><strong>Status:</strong> {order.status}</p>

              <h4>Items:</h4>
              {order.items && order.items.length > 0 ? (
                order.items.map((item, i) => (
                  <div key={i} className="order-item">
                    <p className="item-title">{item.title}</p>
                    <p>Qty: {item.quantity}</p>
                    <p>Price: {formatPrice(item.price)}</p>
                  </div>
                ))
              ) : (
                <p>No items found.</p>
              )}
            </div>

            {/* RIGHT SIDE */}
            <div className="order-right">
              <p><strong>Date:</strong> {formatDate(order.createdAt)}</p>
              <p><strong>Total:</strong> {formatPrice(order.totalAmount)}</p>

              <p>
                <strong>Payment:</strong>{" "}
                {order.paymentStatus || "N/A"}
              </p>

              <p>
                <strong>Delivery:</strong>{" "}
                {order.deliveryStatus || "Pending"}
              </p>
            </div>

          </div>
        ))
      )}
    </div>
  );
};

export default CustomerOrders;