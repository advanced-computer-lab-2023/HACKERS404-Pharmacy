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
  },idDocument: {
    type: String,  
    required: true,
 },
 medicalLicense: {
    type: String,
    required: true,
 },
 medicalDegree: {
    type: String,
    required: true,
 },
 walletBalance: { type: Number, required: false },
}, {
}, {
  timestamps: true,
});

const Pharmacist = mongoose.model('Pharmacist', PharmacistSchema);


module.exports = Pharmacist;