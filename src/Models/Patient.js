const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const PatientSchema = new Schema({
  username: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  dateOfBirth: { type: Date, required: true },
  gender: { type: String, required: true },
  mobileNumber: { type: Number, required: true },
  emergencyContactName: { type: String, required: true },
  emergencyContactNumber: { type: String, required: true },
  emergencyContactRelation: { type: String, required: true },
}, {
  timestamps: true,
});

const Patient = mongoose.model('Patient', PatientSchema,'Patient');


module.exports = Patient;