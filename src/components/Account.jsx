import React, { useEffect, useState } from 'react';
import '../css/Dashboard.css';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Account = () => {
  const [user, setUser] = useState(null);

  axios.defaults.withCredentials = true;

  useEffect(() => {
    axios.get('http://localhost:3001/api/customer/me')
      .then(res => {
        setUser(res.data.user);
      })
      .catch(err => {
        console.log("USER FETCH ERROR:", err);
      });
  }, []);

  return (
    <div>

      {/*  Welcome Header */}
      <div style={{ textAlign: 'center', marginTop: '2px' }}>
        {user ? (
          <div className="dashboard-customer">
            Welcome {user.firstName} {user.lastName}
          </div>
        ) : (
          <h1>Loading...</h1>
        )}
      </div>

      {/* Dashboard */}
      <div className="dashboard2">

        <div className="dashboard2-title-box">
          <div className='dashboard2-title'>Customer Dashboard</div>
        </div>

        {/* BOOKS */}
        <Link to="/books" className="dashboard2-link">
          <div className="dashboard-box">
            <div className='dashboard2-head'>Books</div>
            <div className='dashboard2-info'>Browse available books</div>
          </div>
        </Link>

        {/* CUSTOMERS (optional — usually admin only) */}
        <Link to="/customerorders" className="dashboard2-link">
          <div className="dashboard2-box">
            <div className='dashboard2-head'>Orders</div>
            <div className='dashboard2-info'>View past order</div>
          </div>
        </Link>

      </div>

    </div>
  );
};

export default Account;