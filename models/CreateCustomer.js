import mongoose from "mongoose";

const createCustomerSchema = new mongoose.Schema({
    firstName: {type: String, required: true},
    lastName: {type: String, required: true},
    username: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    user: {type: String, default: 'customer', required: true}

})

const createCustomerModel = mongoose.model('createCustomer', createCustomerSchema)

export {createCustomerModel as createCustomer}