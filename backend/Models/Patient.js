const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const PatientSchema = new Schema({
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
    gender: { type: String, required: true },
    mobileNumber: { type: Number, required: false },
    emergencyContactName: { type: String, required: false },
    emergencyContactNumber: { type: String, required: false },
    emergencyContactRelation: { type: String, required: false },
    deliveryAddresses: { type: [String], required: false },
    currentAddress: { type: String, required: false }, 
    Wallet: { type: Number, required: false },
}, {
    timestamps: true,
});

const Patient = mongoose.model('Patient', PatientSchema, 'Patient');

module.exports = Patient;
