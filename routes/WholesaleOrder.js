import express from 'express';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose'; // FIXED
import { Book } from '../models/Book.js';
import { WholesaleOrder } from '../models/WholesaleOrder.js';

const router = express.Router();

/* =========================
   ADMIN MIDDLEWARE
========================= */
const isAdmin = (req, res, next) => {
  const token = req.cookies?.token;

  console.log("COOKIES:", req.cookies);
  console.log("TOKEN:", req.cookies?.token);

  if (!token) {
    return res.status(401).json({ message: 'Not logged in' });
  }

  try {
    const decoded = jwt.verify(token, process.env.Admin_Key);

    console.log(" DECODED TOKEN:", decoded);

    //  USING "user" ONLY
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
   GET ALL WHOLESALE ORDERS
========================= */
router.get('/all', isAdmin, async (req, res) => {
  console.log(" HIT /ALL ROUTE SUCCESSFULLY");

  try {
    const orders = await WholesaleOrder.find().sort({ createdAt: -1 });

    console.log(" ORDERS FOUND:", orders.length);

    return res.json({ orders });

  } catch (err) {
    console.log("GET ORDERS ERROR:", err.message);
    return res.status(500).json({ message: 'Error fetching orders' });
  }
});

/* =========================
   CREATE WHOLESALE ORDER
   (COST = 30% OF BOOK PRICE)
========================= */
router.post('/create', isAdmin, async (req, res) => {
  try {
    const { supplierName, items } = req.body;

    if (!supplierName || !items || items.length === 0) {
      return res.status(400).json({ message: 'Invalid order data' });
    }

    let processedItems = [];

    for (const item of items) {
      const book = await Book.findById(item.bookId);

      if (!book) continue;

      const costPerUnit = Number((book.price * 0.3).toFixed(2));

      processedItems.push({
        bookId: book._id,
        title: book.title,
        quantity: item.quantity,
        costPerUnit
      });
    }

    const totalCost = processedItems.reduce(
      (sum, item) => sum + item.quantity * item.costPerUnit,
      0
    );

    const order = new WholesaleOrder({
      supplierName,
      items: processedItems,
      totalCost,
      status: 'Pending',
      createdAt: new Date()
    });

    await order.save();

    console.log("ORDER CREATED:", order._id);

    return res.json({ success: true, order });

  } catch (err) {
    console.log("CREATE ORDER ERROR:", err.message);
    return res.status(500).json({ message: 'Error creating wholesale order' });
  }
});

/* =========================
   RECEIVE ORDER + UPDATE STOCK
========================= */
router.put('/receive/:id', isAdmin, async (req, res) => {
  try {
    const order = await WholesaleOrder.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    for (const item of order.items) {
      if (!item.bookId) continue;

      await Book.findByIdAndUpdate(item.bookId, {
        $inc: { stock: Number(item.quantity) }
      });
    }

    order.status = 'Received';
    order.receivedAt = new Date();

    await order.save();

    console.log(" ORDER RECEIVED:", order._id);

    return res.json({ success: true, order });

  } catch (err) {
    console.log("RECEIVE ORDER ERROR:", err.message);
    return res.status(500).json({ message: 'Server error' });
  }
});

export { router as wholesaleRouter };