import mongoose from 'mongoose';

const OrderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      unique: true,
      required: true
    },

    customer: {
      firstName: String,
      lastName: String,
      username: String
    },

    items: [
      {
        title: String,
        quantity: Number,
        price: Number
      }
    ],

    totalPrice: {
      type: Number,
      required: true
    },

    status: {
      type: String,
      default: 'Processing'
    },

    trackingNumber: {
      type: String,
      default: ''
    },

    // FIXED PAYMENT METHOD
    paymentMethod: {
      type: {
        provider: {
          type: String,
          default: 'stripe-simulated'
        },
        cardLast4: {
          type: String,
          default: ''
        }
      }
    },

    //  FIXED DELIVERY
    deliveryType: {
      type: String,
      enum: ['pickup', 'delivery'],
      default: 'pickup'
    },

    address: {
      type: String,
      default: ''
    },

    completedAt: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

export const Order = mongoose.model('Order', OrderSchema);