import express from 'express';
import { Admin } from '../models/Admin.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const router = express.Router();

/* =========================
   ADMIN LOGIN
========================= */
router.post('/login', async (req, res) => {
  try {
    const { username, password, user } = req.body;

    console.log(" ADMIN LOGIN ROUTE HIT");
    console.log("BODY:", req.body);

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password required' });
    }

    if (user !== 'admin') {
      return res.status(400).json({
        message: 'Invalid user type: Need to be an admin'
      });
    }

    const admin = await Admin.findOne({
      username: username.toLowerCase().trim()
    });

    console.log(" ADMIN FROM DB:", admin);

    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    const storedPassword = admin.password;
    console.log(" ADMIN PASSWORD:", storedPassword);
    console.log(" INPUT PASSWORD:", password);

    if (!storedPassword) {
      return res.status(500).json({
        message: 'Admin password missing in database'
      });
    }

    const validPassword = await bcrypt.compare(password, storedPassword);

    if (!validPassword) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    //  CHANGED: removed role, now uses user only
    const token = jwt.sign(
      {
        username: admin.username,
        user: 'admin'
      },
      process.env.Admin_Key,
      { expiresIn: '1h' }
    );

    res.cookie('token', token, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax'
    });

    return res.json({
      login: true,
      user: 'admin',
      message: 'Login successful',
      token
    });

  } catch (err) {
    console.log(" ADMIN LOGIN ERROR:", err);
    return res.status(500).json({
      message: 'Server error',
      error: err.message
    });
  }
});

/* =========================
   LOGOUT
========================= */
router.get('/logout', (req, res) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: false,
    sameSite: 'lax'
  });

  return res.json({
    logout: true,
    message: 'Logout successful'
  });
});

/* =========================
   ADMIN MIDDLEWARE
========================= */
export const isAdmin = (req, res, next) => {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({ message: 'Not logged in' });
  }

  try {
    if (!process.env.Admin_Key) {
      throw new Error("Admin_Key missing");
    }

    const decoded = jwt.verify(token, process.env.Admin_Key);

    console.log(" DECODED TOKEN:", decoded);

    //  CHANGED: now uses user ONLY
    if (decoded.user !== 'admin') {
      return res.status(403).json({ message: 'Admin only' });
    }

    req.user = decoded;
    next();

  } catch (err) {
    console.log("ADMIN AUTH ERROR:", err.message);
    return res.status(401).json({ message: 'Invalid token' });
  }
};

export { router as adminAuthRouter };