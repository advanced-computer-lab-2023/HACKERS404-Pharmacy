const mongoose = require('mongoose');
const orderSchema = new mongoose.Schema({
  orderNumber: {
    type: Number,
    required: true,
  },
  name: { type: String, required: true },
      cartid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Cart', // Reference to the Product model
        required: true,
      },
      amount: {
        type: Number,
        required: true,
      },
      price: {
        type: Number,
        required: true,
      },
  patientid: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient', // Reference to the Customer model
    required: true,
  },
  status: {
    type: String,
    enum: ['Pending', 'Processing', 'Shipped', 'Delivered'],
    default: 'Pending',
  },
  totalAmount: {
    type: Number,
    required: true,
  }
  
});

const Order = mongoose.model('Order', orderSchema,'Order');

module.exports = Order;
