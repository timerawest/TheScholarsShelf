import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
    firstName: {type: String, required: true},
    lastName: {type: String, required: true},
    username: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    user: {type: String, default: 'customer', required: true}

})

const customerModel = mongoose.model('Customer', customerSchema)

export {customerModel as Customer}