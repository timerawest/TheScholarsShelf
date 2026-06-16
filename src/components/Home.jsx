import React from 'react'
import Books from './Books'
import { Link } from 'react-router-dom'
import '../css/Home.css'

const Home = () => {
    return (
        <div className='hero'>
            <div className="hero-content">
             <h1 className='hero-text'>Welcome to The Scholar's Shelf</h1> 
            <p className='hero-description'>
                Browse our collection of the most interesting books to find something you love! 
                </p>
                    <Link to="/books" className='hero-button'>Browse Books</Link>     
        </div>
        <div className="hero-image"></div>
     </div>   
    )
}   

export default Home