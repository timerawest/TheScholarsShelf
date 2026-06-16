
import express from 'express'
import { createCustomer } from '../models/CreateCustomer.js'
import { Customer } from '../models/Customer.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
const router = express.Router();

router.post('/register', async (req, res) => {
    try {
        const { firstName, lastName, username, password, user} = req.body;
        const normalizedUsername = username.toLowerCase();
            const existingCustomer = await Customer.findOne({ username: normalizedUsername });
            if (existingCustomer) {
                return res.json({ message: 'Username already exists' });
            } 
                const hashedPassword = await bcrypt.hash(password, 10);
                const newCustomer = new Customer({ firstName, lastName, username: normalizedUsername, password: hashedPassword});
            
            await newCustomer.save()
            return res.json({ registered: true, message: 'Customer account created successfully' });
            
    } catch (err) {
        return res.status(500).json({ message: 'Server error' });
    }  


})

export {router as createCustomerRouter};