import React, { useState } from 'react';
import '../css/CreateAccount.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const CreateAccount = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  axios.defaults.withCredentials = true;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!firstName || !lastName || !username || !password) {
      return alert("Please fill in all fields");
    }

    try {
      setLoading(true);

      await axios.post('http://localhost:3001/api/customer/register', {
        firstName,
        lastName,
        username: username.toLowerCase(),
        password
      });

      alert("Account created successfully!");
      navigate('/login');

    } catch (err) {
      console.log("CREATE ACCOUNT ERROR:", err);
      alert(err.response?.data?.message || "Failed to create account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='create-login-page'>
      <form className='create-login-container' onSubmit={handleSubmit}>
        <h2>Add Admin</h2>

        <div className="create-form-group-small">
          <label>First Name:</label>
          <input
            type="text"
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>

        <div className="create-form-group-small">
          <label>Last Name:</label>
          <input
            type="text"
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>

        <div className="create-form-group">
          <label>Email:</label>
          <input
            type="text"
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="create-form-group">
          <label>Password:</label>
          <input
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit" className='btn-create' disabled={loading}>
          {loading ? "Creating..." : "Create Account"}
        </button>
      </form>
    </div>
  );
};

export default CreateAccount;