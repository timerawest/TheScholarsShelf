import mongoose from 'mongoose';

const WholesaleOrderSchema = new mongoose.Schema(
  {
    supplierName: String,

    items: [
      {
        bookId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Book'
        },
        title: String,
        quantity: Number,
        costPerUnit: Number
      }
    ],

    totalCost: Number,

    status: {
      type: String,
      default: 'Pending' // Pending → Ordered → Received
    },

    receivedAt: {
      type: Date,
      default: null
    }

  },
  { timestamps: true }
);

export const WholesaleOrder = mongoose.model(
  'WholesaleOrder',
  WholesaleOrderSchema
);