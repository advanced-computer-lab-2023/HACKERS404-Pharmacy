const mongoose = require('mongoose');
const orderSchema = new mongoose.Schema({
  orderNumber: {
    type: Number,
    required: true,
  },
  date:{type:Date,required:true},
  address: { type: String, required: true },
  cartItems: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Cart', // Reference to the Cart model
    required: true,
  }],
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
});

const Order = mongoose.model('Order', orderSchema,'Order');

module.exports = Order;
