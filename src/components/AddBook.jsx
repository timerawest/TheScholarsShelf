import React, { useState } from 'react'
import '../css/AddBook.css'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'


const AddBook = () => {
    const [title, setTitle] = useState('')
    const [author, setAuthor] = useState('')
    const [description, setDescription] = useState('')
    const [price, setPrice] = useState('')
    const [stock, setStock] = useState('')
    const [imageUrl, setImageUrl] = useState('')
    const navigate = useNavigate() 

    axios.defaults.withCredentials = true;

    const handleSubmit = (e) => {
        e.preventDefault()
        axios.post('http://localhost:3001/api/book/register', {
            title, author, description, price, stock, imageUrl
        })
        .then(res =>  { console.log(res.data)
            alert("Book added successfully!")
               navigate('/books')
        })
        .catch(err => console.log(err))
        }   



    return (
            <div className='add-login-page'>
            <form className='add-login-container' onSubmit={handleSubmit}>
                <h2>Add Book</h2> 
                <div className="add-form-group">
                    <label htmlFor="title">Title:</label>
                    <input type="text" id="title" name="title" 
                    onChange={(e) => setTitle(e.target.value)} />
                </div>
                <div className="add-form-group">
                    <label htmlFor="author">Author:</label>
                    <input type="text" id="author" name="author" 
                    onChange={(e) => setAuthor(e.target.value)} />
                </div>
                <div className="add-form-group-long">
                    <label htmlFor="description">Description:</label>
                    <textarea type="text" id="Description" name="description" 
                    onChange={(e) => setDescription(e.target.value)} />
                </div>
                <div className="add-form-group-number">
                    <label htmlFor="price">Price:</label>
                    <input type="number" id="price" name="price" 
                    onChange={(e) => setPrice(e.target.value)} />
                </div>
                <div className="add-form-group-number">
                    <label htmlFor="stock">Stock:</label>
                    <input type="number" id="stock" name="stock" 
                    onChange={(e) => setStock(e.target.value)} />
                </div>
                    <div className="add-form-group">
                    <label htmlFor="imageUrl">Image URL:</label>
                    <input type="text" id="imageUrl" name="imageUrl" 
                    onChange={(e) => setImageUrl(e.target.value)} />
                </div>
                <button type="submit" className='btn-add' >Add Book</button>
            </form>
        </div>
)
}

export default AddBook