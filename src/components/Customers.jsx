import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../css/Customers.css';

const Customers = () => {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    axios
      .get('http://localhost:3001/api/admin/customers', {
        withCredentials: true
      })
      .then(res => {
        setCustomers(res.data.customers || []);
      })
      .catch(err => {
        console.log('Error fetching customers:', err);
      });
  }, []);

  return (
    <div className="customers-container">
      <h1>Customers</h1>

      {customers.length === 0 ? (
        <p className="no-customers">No customers found</p>
      ) : (
        <ul className="customer-list">
          {customers.map(c => (
            <li key={c._id} className="customer-item">
              
              <div className="customer-name">
                {c.firstName} {c.lastName}
              </div>

              <div className="customer-email">
                {c.username}
              </div>

            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Customers;