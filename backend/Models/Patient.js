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
    mobileNumber: { type: Number, required: true },
    emergencyContactFullName: { type: String, required: true },
    emergencyContactMobileNumber: { type: String, required: true },
    emergencyContactRelation: { type: String, required: false, default: "NA" },
    deliveryAddresses: { type: [String], required: false },
    currentAddress: { type: String, required: false },
    medicalHistory:[{
        type: String,
        required: false
    }],
    allergies:{
        type: String,
        required: false
    },
    healthPackage: {
        type: String,
        enum: ['None','Silver', 'Gold', 'Platinum'],
        default: 'None'
    },
    documents: {
        type: [String],
        required: false
    },
    walletBalance: { type: Number, required: false },
}, {
    timestamps: true,
});

const Patient = mongoose.model('Patient', PatientSchema, 'Patient');

module.exports = Patient;
