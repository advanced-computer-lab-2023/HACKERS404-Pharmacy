const mongoose = require('mongoose');
const Patient = require('./Patient');

const Schema = mongoose.Schema;

const CartSchema = new Schema({
  Name: { type: String, required: true },
  Price: { type: Number, required: true },
  Description: { type: String, required: true },
  Details: { type: String, required: true },
  Stock: { type: Number, required: true },
  Sales: { type: Number, required: true },
  Picture: { type: String, required: true },
  Use: { type: String, required: true },
  Amount: {type: Number, required: true},
  PatientId: {type: PatientId, required: true},

}, {
  timestamps: true,
});

const Cart = mongoose.model('Cart', CartSchema,'Cart');


module.exports = Cart;
