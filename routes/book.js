
import express from 'express'
import { Book } from '../models/Book.js'
import bcrypt from 'bcrypt'
import mongoose from 'mongoose'
import jwt from 'jsonwebtoken'
const router = express.Router();

router.post('/register', async (req, res) => {
    try {
        const { title, author, description, price, stock, imageUrl } = req.body;
            const existingBook = await Book.findOne({ title });
            if (existingBook) {
                return res.json({ message: 'Book already exists' });
            } 
                const newBook = new Book({ title, author, description, price, stock, imageUrl });

            await newBook.save()
            return res.json({ registered: true, message: 'Book added successfully' });

    } catch (err) {
        return res.status(500).json({ message: 'Server error' });
    }  

        return res.status(500).json({ message: err.message });
})


router.get('/all', async (req, res) => {
    try {
        const books = await Book.find();
        return res.json({ books });
    } catch (err) {
        return res.status(500).json({ message: 'Server error' });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'Invalid ID' });
        }

        const book = await Book.findById(id);

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        return res.json({ book });

    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { title, author, description, price, stock, imageUrl } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'Invalid ID' });
        }

        const updatedBook = await Book.findByIdAndUpdate(
            id,
            { title, author, description, price, stock, imageUrl },
            { new: true }
        );

        if (!updatedBook) {
            return res.status(404).json({ message: 'Book not found' });
        }

        return res.json({ book: updatedBook });

    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'Invalid ID' });
        }

        const book = await Book.findByIdAndDelete(id);

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        return res.json({ deleted: true, book });

    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
});
export {router as bookRouter};