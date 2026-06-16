import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

import cors from 'cors';
import cookieParser from 'cookie-parser';

import './db.js';

// Routes
import { adminAuthRouter } from './routes/auth.js';
import { customerRouter } from './routes/customer.js';
import { createCustomerRouter } from './routes/createCustomer.js';
import { bookRouter } from './routes/book.js';
import { wholesaleRouter } from './routes/WholesaleOrder.js';
import { orderRouter } from './routes/order.js';
import { adminRouter } from './routes/admin.js';

const app = express();

/* =========================
   MIDDLEWARE (CLEAN ORDER)
========================= */
app.use(cors({
  origin: ['http://localhost:5173'],
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

/* =========================
   ROUTES
========================= */

// AUTH
app.use('/api/auth', adminAuthRouter);

// CUSTOMER
app.use('/api/customer', customerRouter);
app.use('/api/customer', createCustomerRouter);

// BOOKS
app.use('/api/book', bookRouter);

// WHOLESALE
app.use('/api/wholesale', wholesaleRouter);

// ADMIN
app.use('/api/admin', adminRouter);

// FIXED: ORDERS ROUTE (IMPORTANT)
app.use('/api/order', orderRouter);

/* =========================
   START SERVER
========================= */
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log("Server is Running on port " + PORT);
});

app.use((err, req, res, next) => {
  console.error(" GLOBAL ERROR:", err);
  res.status(500).json({ message: err.message });
});


