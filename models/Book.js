import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    title: {type: String, required: true},
    author: {type: String, required: true},
    description: {type: String, required: true},
    price: {type: Number, required: true},
    stock: {type: Number, required: true, default: 0},
    imageUrl: {type: String, required: true}


})

const bookModel = mongoose.model('Book', bookSchema)

export {bookModel as Book}