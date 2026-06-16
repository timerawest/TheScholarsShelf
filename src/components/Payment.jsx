import React, { useState } from 'react';
import { useCart } from './Cart';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../css/Payment.css';

const Payment = () => {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const [deliveryType, setDeliveryType] = useState('pickup');

  // FULL ADDRESS FIELDS
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zip, setZip] = useState('');

  const [loading, setLoading] = useState(false);

  axios.defaults.withCredentials = true;

  const validateCard = () => {
    const cleaned = cardNumber.replace(/\s/g, '');

    if (!/^\d{16}$/.test(cleaned)) {
      alert("Card number must be 16 digits");
      return false;
    }

    if (!/^\d{3,4}$/.test(cvv)) {
      alert("CVV must be 3–4 digits");
      return false;
    }

    if (!expiry.includes('/')) {
      alert("Expiry must be MM/YY");
      return false;
    }

    return true;
  };

  const validateAddress = () => {
    if (deliveryType !== 'delivery') return true;

    if (!street || !city || !state || !zip) {
      alert("Please fill in the full delivery address");
      return false;
    }

    if (!/^\d{5}$/.test(zip)) {
      alert("ZIP code must be 5 digits");
      return false;
    }

    return true;
  };

  const handlePayment = async () => {
    if (!validateCard() || !validateAddress()) return;

    setLoading(true);

    try {
      // simulate processing delay (real-world feel)
      await new Promise(res => setTimeout(res, 1500));

      const res = await axios.post('http://localhost:3001/api/order/create', {
        items: cart.items.map(item => ({
          title: item.book.title,
          quantity: item.quantity,
          price: item.price
        })),

        totalPrice: cart.totalPrice,

        paymentMethod: {
          type: 'stripe-simulated',
          cardLast4: cardNumber.slice(-4)
        },

        deliveryType,

        address:
          deliveryType === 'delivery'
            ? `${street}, ${city}, ${state} ${zip}`
            : 'Pickup in store'
      });

      clearCart();

      alert(`Payment successful! Order #: ${res.data.orderNumber}`);

      navigate('/cart');

    } catch (err) {
      console.log(err);
      alert("Payment failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="payment-container">
      <h1>Checkout</h1>

      <h3>Total: ${cart.totalPrice.toFixed(2)}</h3>

      {/* DELIVERY TYPE */}
      <div className="payment-section">
        <h3>Delivery Option</h3>

        <label>
          <input
            type="radio"
            value="pickup"
            checked={deliveryType === 'pickup'}
            onChange={(e) => setDeliveryType(e.target.value)}
          />
          Pickup
        </label>

        <label>
          <input
            type="radio"
            value="delivery"
            checked={deliveryType === 'delivery'}
            onChange={(e) => setDeliveryType(e.target.value)}
          />
          Delivery
        </label>
      </div>

      {/* FULL ADDRESS */}
      {deliveryType === 'delivery' && (
        <div className="payment-section">
          <h3>Delivery Address</h3>

          <input
            type="text"
            placeholder="Street Address"
            value={street}
            onChange={(e) => setStreet(e.target.value)}
          />

          <input
            type="text"
            placeholder="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <input
            type="text"
            placeholder="State"
            value={state}
            onChange={(e) => setState(e.target.value)}
          />

          <input
            type="text"
            placeholder="ZIP Code"
            value={zip}
            onChange={(e) => setZip(e.target.value)}
          />
        </div>
      )}

      {/* CARD INFO */}
      <div className="payment-section">
        <h3>Card Details</h3>

        <input
          type="text"
          placeholder="Card Number (16 digits)"
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value)}
        />

        <input
          type="text"
          placeholder="MM/YY"
          value={expiry}
          onChange={(e) => setExpiry(e.target.value)}
        />

        <input
          type="text"
          placeholder="CVV"
          value={cvv}
          onChange={(e) => setCvv(e.target.value)}
        />
      </div>

      {/* PAYMENT BUTTON */}
      <button
        onClick={handlePayment}
        className="pay-btn"
        disabled={loading}
      >
        {loading ? "Processing Payment..." : "Pay Now"}
      </button>
    </div>
  );
};

export default Payment;