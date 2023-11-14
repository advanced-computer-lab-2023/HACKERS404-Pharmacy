const mongoose = require('mongoose');
const Cart = require('./Cart');

const orderSchema = new mongoose.Schema({
  Patient:{
    type: mongoose.Types.ObjectId,
    required: true,
    ref: "Patient"
  },
  orderNumber: {
    type: Number,
    required: true
  },
  dateTime: {
    type: Date,
    required: true
  },
  cart: {
    type: Object,
    required: true,
    default: 
    async function fillCart(patientId) {
      const carts = await Cart.find({ patient: patientId });
      return carts;
    }
  },
  totalPrice: {
    type: Number,
    required: true,
    default: function() {
      return this.cart.reduce((total, cartItem) => {
        return total + cartItem.amount * cartItem.price;
      }, 0);
    }
  },
  deliveryAddress: {
    type: String,
    required: true
  },
Status: {
  type: String,
  enum: ['requested', 'working on it', 'out for delivery', 'delivered'],
  required: true,
  default: "requested"
}
});

module.exports = mongoose.model('Order', orderSchema);
