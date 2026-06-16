import React, { useState } from 'react'
import '../css/CreateAccount.css'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'


const CreateAccount = () => {
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate() 

    axios.defaults.withCredentials = true;

    const handleSubmit = (e) => {
        e.preventDefault()
        axios.post('http://localhost:3001/api/customer/register', {
           firstName, lastName, username, password})
        .then((res) => {
        if (res.data.registered) {
            alert("Account created successfully!");
            navigate('/login');

        } else {
        alert(res.data.message);  
         }
        })

    }
    return (
            <div className='create-login-page'>
            <form className='create-login-container' onSubmit={handleSubmit}>
                <h2>Create Account</h2> 
                <div className="create-form-group-small">
                    <label htmlFor="firstName">First Name:</label>
                    <input type="text" id="firstName" name="firstName" 
                    onChange={(e) => setFirstName(e.target.value)} />
                </div>
                <div className="create-form-group-small">
                    <label htmlFor="lastName">Last Name:</label>
                    <input type="text" id="lastName" name="lastName" 
                    onChange={(e) => setLastName(e.target.value)} />
                </div>
                <div className="create-form-group">
                    <label htmlFor="username">Email:</label>
                    <input type="text" id="username" name="username" 
                    onChange={(e) => setUsername(e.target.value)} />
                </div>
                <div className="create-form-group">
                    <label htmlFor="password">Password:</label>
                    <input type="password" id="password" name="password" 
                    onChange={(e) => setPassword(e.target.value)} />
                </div>
                <button type="submit" className='btn-create' >Create Account</button>
            </form>
        </div>
)
}

export default CreateAccount