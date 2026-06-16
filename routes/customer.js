import express from 'express';
import { Customer } from '../models/Customer.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const router = express.Router();

/* =========================
   GET LOGGED IN USER
========================= */
router.get('/me', async (req, res) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({ message: 'Not logged in' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.user !== 'customer') {
      return res.status(403).json({ message: 'Not a customer' });
    }

    const customer = await Customer.findOne({
      username: decoded.username.toLowerCase()
    });

    if (!customer) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.json({
      user: {
        firstName: customer.firstName,
        lastName: customer.lastName,
        username: customer.username
      }
    });

  } catch (err) {
    console.log("ME ERROR:", err.message);
    return res.status(401).json({ message: 'Invalid token' });
  }
});

/* =========================
   LOGIN CUSTOMER
========================= */
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    console.log(" LOGIN HIT", req.body);

    if (!username || !password) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const customer = await Customer.findOne({
      username: username.toLowerCase()
    });

    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }

    const validPassword = await bcrypt.compare(password, customer.password);

    if (!validPassword) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    /*  FIXED TOKEN STRUCTURE */
    const token = jwt.sign(
      {
        username: customer.username,
        user: 'customer'
      },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.cookie('token', token, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax'
    });

    return res.json({
      login: true,
      user: 'customer'
    });

  } catch (err) {
    console.log("LOGIN ERROR:", err.message);
    return res.status(500).json({ message: 'Server error' });
  }
});

/* =========================
   LOGOUT
========================= */
router.get('/logout', (req, res) => {
  res.clearCookie('token', {
    httpOnly: true,
    sameSite: 'lax',
    secure: false
  });

  return res.json({
    logout: true
  });
});

export { router as customerRouter };