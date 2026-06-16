import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../css/Orders.css'

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get('http://localhost:3001/api/admin/orders', {
        withCredentials: true,
      })
      .then(res => {
        console.log('ORDERS RESPONSE:', res.data);

        // supports both {orders: []} OR raw array
        const data = res.data.orders || res.data || [];

        setOrders(Array.isArray(data) ? data : []);
      })
      .catch(err => {
        console.log(
          'FETCH ERROR:',
          err.response?.data || err.message
        );
      })
      .finally(() => setLoading(false));
  }, []);

  const completeOrder = (id) => {
    axios
      .put(
        `http://localhost:3001/api/admin/complete/${id}`,
        {},
        { withCredentials: true }
      )
      .then(res => {
        console.log('UPDATED ORDER:', res.data);

        const updated = res.data.order;

        setOrders(prev =>
          prev.map(order =>
            order._id === id ? updated : order
          )
        );
      })
      .catch(err => {
        console.log(
          'COMPLETE ERROR:',
          err.response?.data || err.message
        );
      });
  };

  if (loading) return <h2>Loading orders...</h2>;

  return (
    <div>
      <h1>Orders</h1>

      {orders.length === 0 && <p>No orders found</p>}

      {orders.map(order => (
        <div key={order._id} className="order-box">
          <p><strong>Order #:</strong> {order.orderNumber}</p>
          <p><strong>Status:</strong> {order.status}</p>
          <p><strong>Total:</strong> ${order.totalPrice}</p>

          {order.completedAt && (
            <p>
              Completed:{' '}
              {new Date(order.completedAt).toLocaleString()}
            </p>
          )}

          {order.status !== 'Completed' ? (
            <button onClick={() => completeOrder(order._id)}>
              Mark as Completed
            </button>
          ) : (
            <span style={{ color: 'green', fontWeight: 'bold' }}>
              ✔ Completed
            </span>
          )}
        </div>
      ))}
    </div>
  );
};

export default Orders;