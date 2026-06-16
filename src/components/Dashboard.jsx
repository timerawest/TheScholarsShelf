import React from 'react';
import '../css/Dashboard.css';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <div className="dashboard">

      <div className="dashboard-title-box">
        <div className='dashboard-title'>Admin Dashboard</div>
      </div>

      {/* BOOKS */}
      <Link to="/books" className="dashboard-link">
        <div className="dashboard-box">
          <div className='dashboard-head'>Books</div>
          <div className='dashboard-info'>Total Number of Books</div>
        </div>
      </Link>

      {/* CUSTOMERS */}
      <Link to="/customers" className="dashboard-link">
        <div className="dashboard-box">
          <div className='dashboard-head'>Customers</div>
          <div className='dashboard-info'>Total Number of Customers</div>
        </div>
      </Link>

      {/* ADMINS */}
      <Link to="/admin" className="dashboard-link">
        <div className="dashboard-box">
          <div className='dashboard-head'>Admins</div>
          <div className='dashboard-info'>Total Number of Admins</div>
        </div>
      </Link>

      {/* ORDERS */}
      <Link to="/adminorders" className="dashboard-link">
        <div className="dashboard-box">
          <div className='dashboard-head'>Orders</div>
          <div className='dashboard-info'>Total Number of Orders</div>
        </div>
      </Link>

    </div>
  );
};

export default Dashboard;