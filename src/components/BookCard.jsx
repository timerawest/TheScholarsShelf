
import React from 'react';
import '../css/Book.css';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from './Cart';

const BookCard = ({ book, user }) => {
  const { title, author, price, stock, imageUrl } = book;

  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(book);
    navigate('/cart');
  };

  return (
    <div className="book-card">
      <img src={imageUrl} alt={title} className="book-image" />

      <div className="book-card-desc">
        <div className="book-title">{title}</div>
        <div className="book-author">Author: {author}</div>
        <div className="book-price">
          Price: ${Number(price || 0).toFixed(2)}
        </div>
        <div className="book-stock">
          Stock: {Number(stock || 0)}
        </div>
      </div>

      {user === 'customer' && (
        <div className="book-card-buy">
          <Link to={`/description/${book._id}`} className="btn">
            Description
          </Link>

          <button className="btn" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      )}

      {user === 'admin' && (
        <div className="book-card-buy">
          <Link to={`/book/${book._id}`} className="btn edit">
            Edit
          </Link>
          <Link to={`/delete/${book._id}`} className="btn delete">
            Delete
          </Link>
        </div>
      )}
    </div>
  );
};

export default BookCard;