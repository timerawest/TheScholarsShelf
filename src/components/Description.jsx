import React, { useState, useEffect } from 'react';
import '../css/Description.css';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { useCart } from './Cart'; // adjust path if needed

const Description = () => {
  const [book, setBook] = useState(null);

  const navigate = useNavigate();
  const { id } = useParams();

  const { addToCart } = useCart();

  axios.defaults.withCredentials = true;

  useEffect(() => {
    axios.get(`http://localhost:3001/api/book/${id}`)
      .then(res => {
        setBook(res.data.book);
      });
  }, [id]);

  // Add to cart handler
  const handleAddToCart = () => {
    addToCart(book);
    navigate('/cart');
  };

  // Prevent crash while loading
  if (!book) return <div>Loading...</div>;

  return (
    <div className='description-login-page'>
      <img
        src={book.imageUrl}
        alt={book.title}
        className="display-box-image"
      />

      <div className="description-form-group">
        <div className="display-box-title">{book.title}</div>
        <div className="display-box-author">{book.author}</div>
        <div className="display-box-description">{book.description}</div>
        <div className="display-box-price">${book.price}</div>
        <div className="display-box-stock">
          {book.stock} books left in stock
        </div>

        <button className="btn-cart" onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default Description;