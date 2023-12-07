const mongoose = require('mongoose');
const Patient = require('./Patient');

const Schema = mongoose.Schema;

const CartSchema = new Schema({
  name: { type: String, required: false },
  price: { type: Number, required: false },
  description: { type: String, required: false },
  details: { type: String, required: false },
  stock: { type: Number, required: false },
  sales: { type: Number, required: false },
  picture: { type: String, required: false },
  use: { type: String, required: false },
  amount: { type: Number, required: false },
  patientid: {
    type: mongoose.Types.ObjectId,
    required: false,
    ref: "Patient"
  },
  medicineid: {
    type: mongoose.Types.ObjectId,
    required: false,
    ref: "Medicine"
  },
}, {
  timestamps: true,
});

const Cart = mongoose.model('Cart', CartSchema);

module.exports = Cart;
