import React from 'react'
import { Link } from 'react-router-dom'
import '../css/Navbar.css'

const Navbar = ({user}) => {
    return (
        <nav className='navbar'>
            <div className='navbar-left'>
                {user === 'admin' && (
                    <>
                        <Link to="/dashboard" className='navbar-brand'>The Scholar's Shelf</Link>
                    </>
                )}
                {user === '' && (
                    <>
                        <Link to="/" className='navbar-brand'>The Scholar's Shelf</Link>
                    </>
                )}
                {user === 'customer' && (
                    <>
                        <Link to="/" className='navbar-brand'>The Scholar's Shelf</Link>
                    </>
                )}
            </div>
            <div className='navbar-right'>
                {user === '' && (
                    <>
                        <Link to="/books" className='navbar-links'>Books</Link>
                        <Link to="/createaccount" className='navbar-links'>Create Account</Link>
                        <Link to="/login" className='navbar-links'>Login</Link>
                    </>
                )}
                {user === 'admin' && (
                    <>
                        <Link to="/addbook" className='navbar-links'>Add Book</Link>
                        <Link to="/books" className='navbar-links'>Books</Link>
                        <Link to="/adminorderbooks" className='navbar-links'>Inventory</Link>
                        <Link to="/logout" className='navbar-links'>Logout</Link>
                    </>
                )}

                {user === 'customer' && (
                    <>
                        <Link to="/account" className='navbar-links'>Account</Link>
                        <Link to="/books" className='navbar-links'>Books</Link>
                        <Link to="/cart" className='navbar-links'>Cart</Link>
                        <Link to="/logout" className='navbar-links'>Logout</Link>
                    </>
                )}
            </div>    
        </nav>
    )
}

export default Navbar