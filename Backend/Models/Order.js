const mongoose = require('mongoose');
const Cart = require('./Cart');

const orderSchema = new mongoose.Schema({
  orderNumber: {
    type: Number,
    required: true
  },
  dateTime: {
    type: Date,
    required: true
  },
  cart: {
    type: [Cart],
    required: true
  },
  totalPrice: {
    type: Number,
    required: true
  },
  deliveryAddress: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('Order', orderSchema);
