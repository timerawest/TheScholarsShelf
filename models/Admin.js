import mongoose from 'mongoose';

const AdminSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  user: {
    type: String,
    default: 'admin'
  }
});

export const Admin = mongoose.model('Admin', AdminSchema);
