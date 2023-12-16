const mongoose = require('mongoose');

const salesSchema = new mongoose.Schema({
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
  medicineId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Medicine', // Reference to the Cart model
    required: true,
  },
    date:{type:Date,required:true},
    amount: {
      type: Number,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },


});

const Sales = mongoose.model('Order', salesSchema);

module.exports = Sales;
