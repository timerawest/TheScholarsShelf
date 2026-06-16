import React, { useState, useEffect } from 'react'
import '../css/AddBook.css'
import { useNavigate, useParams  } from 'react-router-dom'
import axios from 'axios'


const EditBook = () => {
    const [title, setTitle] = useState('')
    const [author, setAuthor] = useState('')
    const [description, setDescription] = useState('')
    const [price, setPrice] = useState('')
    const [imageUrl, setImageUrl] = useState('')
    const [stock, setStock] = useState('')
    const navigate = useNavigate() 
    const {id} = useParams()

    axios.defaults.withCredentials = true;

    useEffect(() => {
        axios.get(`http://localhost:3001/api/book/${id}`)
            .then(res => {
                setTitle(res.data.book.title)
                setAuthor(res.data.book.author)
                setDescription(res.data.book.description)
                setPrice(res.data.book.price)
                setStock(res.data.book.stock)
                setImageUrl(res.data.book.imageUrl)
            })

    },[id])



    const handleSubmit = (e) => {
        e.preventDefault()

        axios.put(`http://localhost:3001/api/book/${id}`, {
            title, author, description, price, stock, imageUrl
        })
        .then(res =>  { 
            console.log("updated:", res.data)
            alert("Book update successful")
            navigate('/books')
        })
        .catch(err => console.log(err))   
    }


    return (
            <div className='add-login-page'>
            <form className='add-login-container' onSubmit={handleSubmit}>
                <h2>Edit Book</h2> 
                <div className="add-form-group">
                    <label htmlFor="title">Title:</label>
                    <input type="text" id="title" name="title" value={title}
                    onChange={(e) => setTitle(e.target.value)} />
                </div>
                <div className="add-form-group">
                    <label htmlFor="author">Author:</label>
                    <input type="text" id="author" name="author" value={author}
                    onChange={(e) => setAuthor(e.target.value)} />
                </div>
                    <div className="add-form-group-long">
                    <label htmlFor="description">Description:</label>
                    <textarea type="text" id="Description" name="description" value={description}
                    onChange={(e) => setDescription(e.target.value)} />
                </div>
                <div className="add-form-group-number">
                    <label htmlFor="price">Price:</label>
                    <input type="number" id="price" name="price" value={price}
                    onChange={(e) => setPrice(e.target.value)} />
                </div>
                <div className="add-form-group-number">
                    <label htmlFor="stock">Stock:</label>
                    <input type="number" id="stock" name="stock" value={stock}
                    onChange={(e) => setStock(e.target.value)} />
                </div>
                    <div className="add-form-group">
                    <label htmlFor="imageUrl">Image:</label>
                    <input type="text" id="imageUrl" name="imageUrl" value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)} />
                </div>
                <button type="submit" className='btn-add' >Save Changes</button>
            </form>
        </div>
)
}

export default EditBook