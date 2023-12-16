const mongoose = require('mongoose');

const salesSchema = new mongoose.Schema({
  medicineId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Medicine', // Reference to the Medicine model
    required: true,
  },
  medicineName: {
    type: String,
    required: true,
  },
  month: {
    type: number,
    required: true,
  },
  amount: {
    type: number,
    required: true,
  },
  price: {
    type: number,
    required: true,
  },
  total: {
        type: number,
        required: true,
    }
  }
  );

const Sales = mongoose.model('Sales', salesSchema);

module.exports = Sales;
