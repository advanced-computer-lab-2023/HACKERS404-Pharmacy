const mongoose = require('mongoose');
let price=0;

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
    enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'],
    default: 'Pending',
  },
  paymentMethod: {
    type: String,
    enum: ['Cash on Delivery', 'Credit Card', 'Wallet'],
    default: 'Cash on Delivery',
  },
  totalPrice: {
    type: Number,
    required: true,
    default: price=  function() {
      this.cartItems.forEach(item => {
        price += item.price * item.amount;
      });
      return price;
    },
    set: function() {
      throw new Error('totalPrice is not editable');
    },
  },
});

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;
