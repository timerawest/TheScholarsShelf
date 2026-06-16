
import React, { useState, useEffect } from 'react'
import axios from 'axios'
import BookCard from './BookCard'
import '../css/Book.css'

const Books = ({ user }) => {
    const [books, setBooks] = useState([])
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');    

    useEffect(() => {
        fetchBooks();
     }, []);

     const fetchBooks = () => {
        axios.get('http://localhost:3001/api/book/all')
        .then(res => { 
            setBooks(res.data.books)
            setLoading(false);
        })
            .catch(err => {
                console.log(err);
                setError('Failed to load books');
                setLoading(false);
        });
    };


    if (loading) return <div>Loading books...</div>;
    if (error) return <div>{error}</div>;  
    if (!books.length) return <div>No books available</div>;

    return (
        <div className="book-list">
            {books.map(book => 
                    <BookCard key={book._id} 
                            book={book} 
                            user={user} 
                            refreshBooks={fetchBooks}/>
                )}
        </div>

    );
};  

export default Books;