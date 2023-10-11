const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const MedicineSchema = new Schema({
  Name: { type: String, required: true },
  Price: { type: Number, required: true },
  Description: { type: String, required: true },
  Details: { type: String, required: true },
  Stock: { type: Number, required: true },
  Sales: { type: Number, required: true },
  Picture: { type: String, required: true },
  Use: { type: String, required: true },

}, {
  timestamps: true,
});

const Medicine = mongoose.model('Medicine', MedicineSchema,'Medicine');


module.exports = Medicine;
