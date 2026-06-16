import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../css/AdminOrderBooks.css';

const AdminOrderBooks = () => {
  const [orders, setOrders] = useState([]);
  const [books, setBooks] = useState([]);

  const [supplierName, setSupplierName] = useState('');
  const [items, setItems] = useState([]);

  axios.defaults.withCredentials = true;

  /* =========================
     FETCH DATA
  ========================= */
  useEffect(() => {
    fetchOrders();
    fetchBooks();
  }, []);

  const fetchOrders = () => {
    axios.get('http://localhost:3001/api/wholesale/all', {
      withCredentials: true
    })
    .then(res => {
      console.log(" ORDERS:", res.data.orders);
      setOrders(res.data.orders || []);
    })
    .catch(err => console.log("FETCH ORDERS ERROR:", err));
  };

  const fetchBooks = () => {
    axios.get('http://localhost:3001/api/book/all', {
      withCredentials: true
    })
    .then(res => {
      setBooks(res.data.books || []);
    })
    .catch(err => console.log("FETCH BOOKS ERROR:", err));
  };

  /* =========================
     ADD ITEM
  ========================= */
  const addItem = (book) => {
    setItems(prev => [
      ...prev,
      {
        bookId: book._id,
        title: book.title,
        quantity: 1,
        costPerUnit: book.price * 0.5
      }
    ]);
  };

  const updateItemQty = (index, qty) => {
    const updated = [...items];
    updated[index].quantity = qty;
    setItems(updated);
  };

  /* =========================
     CREATE ORDER
  ========================= */
  const createOrder = () => {
    axios.post('http://localhost:3001/api/wholesale/create', {
      supplierName,
      items
    }, {
      withCredentials: true
    })
    .then(() => {
      fetchOrders();
      setSupplierName('');
      setItems([]);
    })
    .catch(err => console.log("CREATE ORDER ERROR:", err));
  };

  /* =========================
     RECEIVE ORDER
  ========================= */
  const receiveOrder = (id) => {
    axios.put(`http://localhost:3001/api/wholesale/receive/${id}`, {}, {
      withCredentials: true
    })
    .then(res => {
      setOrders(prev =>
        prev.map(o => o._id === id ? res.data.order : o)
      );
    })
    .catch(err => console.log("RECEIVE ORDER ERROR:", err));
  };

  /* =========================
     UI
  ========================= */
  return (
    <div className="wholesale-page">

      <h1>Admin - Wholesale Book Orders</h1>

      {/* CREATE ORDER */}
      <div className="create-order-section">
        <h2>Create Restock Order</h2>

        <input
          type="text"
          placeholder="Supplier Name"
          value={supplierName}
          onChange={(e) => setSupplierName(e.target.value)}
        />

        <h3>Books</h3>
          <div className="book-list">
            {books.map(book => (
          <div key={book._id} className="book-item">

          <div className="book-info">
          <span className="book-title">{book.title}</span>

        {/*  STOCK DISPLAY ADDED */}
        <span className="book-stock">
          Stock: {book.stock ?? 0}
        </span>
      </div>

      <button onClick={() => addItem(book)}>
        Add
      </button>
    </div>
  ))}
</div>

        <h3>Order Items</h3>
        {items.map((item, index) => (
          <div key={index} className="order-item">
            <p>{item.title}</p>

            <input
              type="number"
              value={item.quantity}
              onChange={(e) =>
                updateItemQty(index, Number(e.target.value))
              }
            />
          </div>
        ))}

        <button className="create-btn" onClick={createOrder}>
          Create Order
        </button>
      </div>

      {/* =========================
          EXISTING ORDERS
      ========================= */}
      <div className="orders-section">
        <h2>Existing Orders</h2>

        {orders.length === 0 ? (
          <p>No orders found</p>
        ) : (
          orders.map(order => (
            <div key={order._id} className="order-card">

              {/* HEADER */}
              <div className="order-line">

                <span className="col order-supplier">
                  {order.supplierName || "Unknown Supplier"}
                </span>

                <span className={`col order-status ${order.status?.toLowerCase()}`}>
                  {order.status}
                </span>

                <span className="col order-cost">
                  ${order.totalCost || 0}
                </span>

                {order.status !== 'Received' ? (
                  <button onClick={() => receiveOrder(order._id)}>
                    Mark as Received
                  </button>
                ) : (
                  <span className="received-text">
                    Received:{" "}
                    {order.receivedAt
                      ? new Date(order.receivedAt).toLocaleDateString()
                      : "N/A"}
                  </span>
                )}

              </div>

              {/* ITEMS */}
              <div className="order-items">
                {order.items?.length > 0 ? (
                  order.items.map((item, i) => (
                    <div key={i} className="order-item-row">
                      {item.title} — Qty: {item.quantity}
                    </div>
                  ))
                ) : (
                  <div className="order-item-row">No items</div>
                )}
              </div>

            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminOrderBooks;