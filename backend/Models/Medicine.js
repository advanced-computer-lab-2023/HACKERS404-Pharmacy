const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const MedicineSchema = new Schema({
  Name: { type: String, required: false },
  Price: { type: Number, required: false },
  Description: { type: String, required: false },
  Details: { type: String, required: false },
  Stock: { type: Number, required: false },
  Sales: { type: Number, required: false },
  Picture: { type: String, required: false },
  Use: { type: String, required: false },

}, {
  timestamps: true,
});

const Medicine = mongoose.model('Medicine', MedicineSchema,'Medicine');


module.exports = Medicine;
