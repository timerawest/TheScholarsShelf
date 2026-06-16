import express from 'express';
import { Order } from '../models/Order.js';
import jwt from 'jsonwebtoken';

const router = express.Router();

/* =========================
   AUTH MIDDLEWARE (ADMIN)
========================= */
const isAdmin = (req, res, next) => {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({ message: 'Not logged in' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.user !== 'admin') {
      return res.status(403).json({ message: 'Admin only' });
    }

    req.user = decoded;
    next();

  } catch (err) {
    console.log("Admin auth error:", err);
    return res.status(401).json({ message: 'Invalid token' });
  }
};

/* =========================
   GET ALL ORDERS (ADMIN)
========================= */
router.get('/orders', isAdmin, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json({ orders });

  } catch (err) {
    console.log("Fetch orders error:", err);
    res.status(500).json({ message: 'Server error' });
  }
});

/* =========================
   COMPLETE ORDER (ADMIN)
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
    console.log("Complete order error:", err);
    res.status(500).json({ message: 'Server error' });
  }
});

/* =========================
   GET MY ORDERS (CUSTOMER)
========================= */
router.get('/my-orders', async (req, res) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({ message: 'Not logged in' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const orders = await Order.find({
      "customer.username": decoded.username
    }).sort({ createdAt: -1 });

    res.json({ orders });

  } catch (err) {
    console.log("My orders error:", err);
    res.status(500).json({ message: 'Error fetching orders' });
  }
});

/* =========================
   CREATE ORDER (FULLY FIXED)
========================= */
router.post('/create', async (req, res) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({ message: "Not logged in" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const {
      items,
      totalPrice,
      paymentMethod,
      deliveryType,
      address
    } = req.body;

    console.log(" ORDER BODY:", req.body);

    // VALIDATION
    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    if (!totalPrice && totalPrice !== 0) {
      return res.status(400).json({ message: "Missing total price" });
    }

    if (!deliveryType) {
      return res.status(400).json({ message: "Missing delivery type" });
    }

    if (deliveryType === "delivery" && !address) {
      return res.status(400).json({ message: "Delivery address required" });
    }

    //  FIX 1: GENERATE ORDER NUMBER
    const orderNumber = `ORD-${Date.now()}`;

    const newOrder = new Order({
      orderNumber, //  REQUIRED FIX

      customer: {
        firstName: decoded.firstName || "",
        lastName: decoded.lastName || "",
        username: decoded.username
      },

      items: items.map(item => ({
        title: item.title,
        quantity: item.quantity,
        price: item.price
      })),

      totalPrice,

      //  FIX 2: MATCH SCHEMA STRUCTURE
      paymentMethod: {
        provider: paymentMethod?.type || 'stripe-simulated',
        cardLast4: paymentMethod?.cardLast4 || ''
      },

      deliveryType,
      address: address || '',

      status: "Processing",
      completedAt: null
    });

    console.log(" FINAL ORDER:", newOrder);

    await newOrder.save();

    res.json({
      message: "Order created successfully",
      orderNumber
    });

  } catch (err) {
    console.log(" ORDER CREATE ERROR:", err);

    return res.status(500).json({
      message: "Order creation failed",
      error: err.message,
      details: err.errors
    });
  }
});

export { router as orderRouter };