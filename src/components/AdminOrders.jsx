import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../css/AdminOrders.css';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  ResponsiveContainer
} from 'recharts';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);

  axios.defaults.withCredentials = true;

  const fetchOrders = () => {
    axios.get('http://localhost:3001/api/admin/orders')
      .then(res => setOrders(res.data.orders))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const markCompleted = (id) => {
    axios.put(`http://localhost:3001/api/admin/complete/${id}`)
      .then(() => fetchOrders())
      .catch(err => console.log(err));
  };

  // =========================
  // GROUP BY MONTH
  // =========================
  const formatMonth = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleString('default', { month: 'short', year: 'numeric' });
  };

  const monthlyDataMap = {};

  orders.forEach(order => {
    const month = formatMonth(order.createdAt);

    if (!monthlyDataMap[month]) {
      monthlyDataMap[month] = {
        month,
        totalRevenue: 0,
        completed: 0,
        processing: 0
      };
    }

    monthlyDataMap[month].totalRevenue += order.totalPrice || 0;

    if (order.status === 'Completed') {
      monthlyDataMap[month].completed += 1;
    } else {
      monthlyDataMap[month].processing += 1;
    }
  });

  const chartData = Object.values(monthlyDataMap);

  return (
    <div className="admin-orders-page">

      <h1>Orders Dashboard</h1>

      {/* =========================
          CHART
      ========================= */}
      <div className="chart-container">
        <ResponsiveContainer>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />

            <Bar dataKey="completed" fill="#4CAF50" name="Completed Orders" />
            <Bar dataKey="processing" fill="#FF9800" name="Processing Orders" />
            <Bar dataKey="totalRevenue" fill="#8884d8" name="Revenue ($)" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* =========================
          ORDERS LIST
      ========================= */}
      <ul className="orders-list">
        {orders.map(o => (
          <li key={o._id} className="order-item">

            <div className="order-info">
              <strong>{o.orderNumber}</strong> — ${o.totalPrice} —{' '}
              <span className={o.status === 'Completed'
                ? 'status-completed'
                : 'status-processing'
              }>
                {o.status}
              </span>
            </div>

            {o.status !== 'Completed' && (
              <button
                className="complete-btn"
                onClick={() => markCompleted(o._id)}
              >
                Mark Completed
              </button>
            )}

          </li>
        ))}
      </ul>

    </div>
  );
};

export default AdminOrders;