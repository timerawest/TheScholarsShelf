import express from 'express';
import jwt from 'jsonwebtoken';
import { Customer } from '../models/Customer.js';
import { Order } from '../models/Order.js';
import { Admin } from '../models/Admin.js';

const router = express.Router();

/* =========================
   ADMIN MIDDLEWARE (FIXED)
========================= */
const isAdmin = (req, res, next) => {
  const token = req.cookies?.token;

  console.log(" ADMIN MIDDLEWARE HIT");
  console.log("COOKIES:", req.cookies);
  console.log("TOKEN:", token);

  if (!token) {
    return res.status(401).json({ message: 'Not logged in' });
  }

  try {
    const decoded = jwt.verify(token, process.env.Admin_Key);

    console.log(" DECODED TOKEN:", decoded);

    /*  FIXED HERE */
    if (decoded.user !== 'admin') {
      return res.status(403).json({ message: 'Admin only' });
    }

    req.user = decoded;
    next();

  } catch (err) {
    console.log(" ADMIN AUTH ERROR:", err.message);
    return res.status(401).json({ message: 'Invalid token' });
  }
};

/* =========================
   GET ADMINS
========================= */
router.get('/admins', isAdmin, async (req, res) => {
  try {
    const admins = await Admin.find().sort({ createdAt: -1 });
    res.json({ admins });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

/* =========================
   ADD ADMIN
========================= */
router.post('/add-admin', isAdmin, async (req, res) => {
  try {
    const { username } = req.body;

    if (!username) {
      return res.status(400).json({ message: 'Username required' });
    }

    const existing = await Admin.findOne({
      username: username.toLowerCase()
    });

    if (existing) {
      return res.status(400).json({ message: 'Admin already exists' });
    }

    const newAdmin = new Admin({
      username: username.toLowerCase()
    });

    await newAdmin.save();

    res.json({
      message: 'Admin added successfully',
      admin: newAdmin
    });

  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

/* =========================
   GET CUSTOMERS
========================= */
router.get('/customers', isAdmin, async (req, res) => {
  try {
    const customers = await Customer.find({}, '-password');
    res.json({ customers });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

/* =========================
   GET ORDERS
========================= */
router.get('/orders', isAdmin, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json({ orders });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

/* =========================
   COMPLETE ORDER
========================= */
router.put('/complete/:id', isAdmin, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      {
        status: 'Completed',
        completedAt: new Date()
      },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({ order });

  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

export { router as adminRouter };