import React, { useState } from 'react';
import '../css/Login.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = ({ setGlobalUser }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState('customer');

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      username: username.toLowerCase(),
      password,
      user
    };

    const url =
      user === 'admin'
        ? 'http://localhost:3001/api/auth/login'
        : 'http://localhost:3001/api/customer/login';

    axios.post(url, payload, { withCredentials: true })
      .then(res => {
        console.log("Login Response:", res.data);

        if (res.data.login) {
          setGlobalUser(user);

          if (user === 'admin') {
            navigate('/dashboard');
          } else {
            navigate('/account');
          }
        }
      })
      .catch(err => {
        const status = err.response?.status;
        const message = err.response?.data?.message;

        console.log("LOGIN ERROR:", err.response?.data);

        if (status === 404) {
          alert("Username not found");
        } else if (status === 401) {
          alert("Incorrect password");
        } else if (status === 400) {
          alert(message || "Invalid login request");
        } else {
          alert("Server error. Please try again.");
        }
      });
  };

  return (
    <div className='login-page'>
      <form className='login-container' onSubmit={handleSubmit}>
        <h2>Login</h2>

        <div className="form-group">
          <label>Username:</label>
          <input
            type="text"
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>User:</label>
          <select
            value={user}
            onChange={(e) => setUser(e.target.value)}
          >
            <option value="customer">Customer</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <button className='btn-login' type="submit">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;