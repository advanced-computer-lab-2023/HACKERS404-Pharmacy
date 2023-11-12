const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const PharmacistSchema = new Schema({
  userData: {
    type: mongoose.Types.ObjectId,
    required: true,
    ref: "User"
  },
  username: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  dateOfBirth: { type: Date, required: true },
  hourlyRate: { type: Number, required: true },
  affiliation: { type: String, required: true },
  educationalBackground: { type: String, required: true },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending',
  }
}, {
  timestamps: true,
});

const Pharmacist = mongoose.model('Pharmacist', PharmacistSchema,'Pharmacist');


module.exports = Pharmacist;