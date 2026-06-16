import React, { useEffect, useState } from 'react';
import { useCart } from './Cart';
import axios from 'axios';
import '../css/FinalOrder.css';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

const finalOrder = () => {
  const { cart } = useCart();
  const [user, setUser] = useState(null);

  axios.defaults.withCredentials = true;

  useEffect(() => {
    axios.get('http://localhost:3001/api/customer/me')
      .then(res => {
        setUser(res.data.user);
      })
      .catch(() => {
        console.log("User not logged in");
      });
  }, []);

  if (!user) return <div>Please log in to continue.</div>;

  return (
    <div className="checkout-container">
      <h1>Checkout</h1>

      {/*  User Info */}
      <div className="user-info">
        <h2>Customer Info</h2>
        <p><strong>First Name:</strong> {user.firstName}</p>
        <p><strong>Last Name:</strong> {user.lastName}</p>
        <p><strong>Email:</strong> {user.username}</p>
      </div>

      {/*  Cart Items */}
      <div className="cart-summary">
        <h2>Order Summary</h2>

        {cart.items.map(item => (
          <div key={item.book._id} className="checkout-item">
            <span>{item.book.title} ( Qty: {item.quantity} )</span>
            <span>${item.price.toFixed(2)}</span>
          </div>
        ))}

        <h3>Total: ${cart.totalPrice.toFixed(2)}</h3>
      </div>
        
      <Link to="/payment" className="place-order-btn">
  Proceed to Payment
</Link>

    </div>
  );
};

export default finalOrder;