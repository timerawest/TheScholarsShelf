import React, { createContext, useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../css/CartPage.css'; 

// Context
const CartContext = createContext(null);

// Constants
const CART_KEY = 'cart';
const EMPTY_CART = {
  items: [],
  totalPrice: 0,
  totalCount: 0,
};

// Provider
export const CartProvider = ({ children }) => {
  const getCartFromLocalStorage = () => {
    const storedCart = localStorage.getItem(CART_KEY);
    return storedCart ? JSON.parse(storedCart) : EMPTY_CART;
  };

  const initCart = getCartFromLocalStorage();

  const [cartItems, setCartItems] = useState(initCart.items);
  const [totalPrice, setTotalPrice] = useState(initCart.totalPrice);
  const [totalCount, setTotalCount] = useState(initCart.totalCount);

  useEffect(() => {
    const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);
    const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    setTotalPrice(totalPrice);
    setTotalCount(totalCount);

    localStorage.setItem(
      CART_KEY,
      JSON.stringify({
        items: cartItems,
        totalPrice,
        totalCount,
      })
    );
  }, [cartItems]);

  const addToCart = (book) => {
    const existingItem = cartItems.find(item => item.book._id === book._id);

    if (existingItem) {
      changeQuantity(existingItem, existingItem.quantity + 1);
    } else {
      setCartItems([
        ...cartItems,
        {
          book,
          quantity: 1,
          price: book.price,
        },
      ]);
    }
  };

  const removeFromCart = (bookId) => {
    setCartItems(cartItems.filter(item => item.book._id !== bookId));
  };

  const changeQuantity = (cartItem, newQuantity) => {
    const updatedItem = {
      ...cartItem,
      quantity: newQuantity,
      price: cartItem.book.price * newQuantity,
    };

    setCartItems(
      cartItems.map(item =>
        item.book._id === cartItem.book._id ? updatedItem : item
      )
    );
  };

  const clearCart = () => {
    localStorage.removeItem(CART_KEY);
    setCartItems([]);
    setTotalPrice(0);
    setTotalCount(0);
  };

  return (
    <CartContext.Provider
      value={{
        cart: { items: cartItems, totalPrice, totalCount },
        addToCart,
        removeFromCart,
        changeQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Hook
export const useCart = () => useContext(CartContext);

// Cart Page
export default function Cart() {
  const { cart, removeFromCart, changeQuantity } = useCart();

  return (
    <div className="container">
      <h1>Cart</h1>

      {cart.items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="list">
            {cart.items.map(item => (
              <li key={item.book._id}>
                <img
                  src={item.book.imageUrl}
                  alt={item.book.title}
                  className="image"
                />

                <div className="list-link" >
                  <Link to={`/description/${item.book._id}`}>
                    {item.book.title}
                  </Link>
                </div>

                <div>
                  <select
                    value={item.quantity}
                    onChange={e =>
                      changeQuantity(item, Number(e.target.value))
                    }
                  >
                    {[...Array(10).keys()].map(x => (
                      <option key={x + 1} value={x + 1}>
                        {x + 1}
                      </option>
                    ))}
                  </select>
                </div>

                <div>${item.price.toFixed(2)}</div>

                <button
                  className="remove_button"
                  onClick={() => removeFromCart(item.book._id)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <div className="checkout">
            <div>Total Items: {cart.totalCount}</div>
            <div>Total Price: ${cart.totalPrice.toFixed(2)}</div>

            <Link to="/finalorder" className="checkout_btn">
              Proceed to Checkout
            </Link>
          </div>
        </>
      )}
    </div>
  );
}