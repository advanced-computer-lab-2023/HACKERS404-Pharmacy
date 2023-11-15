const express = require('express');
const router = express.Router();  
const PatientModel = require('../Models/Patient');

router.post('/addAddress', async (req, res) => {
    try {
        const { userData, newAddress } = req.body;
        if (!newAddress) {
            return res.status(400).send('Address is required');
        }

        // Find the patient document by the userData field, which contains the ObjectId of the User
        const patient = await PatientModel.findOne({ userData: userData });
        if (!patient) {
            return res.status(404).send('Patient not found');
        }

        patient.deliveryAddresses.push(newAddress);
        await patient.save();

        res.status(200).send(patient.deliveryAddresses);
    } catch (error) {
        console.error("Error adding new address:", error);
        res.status(500).send(error);
    }
});




router.get('/getAddresses', async (req, res) => {
    try {
        const { userData } = req.query; // Assuming userData is sent as a query parameter

        // Find the patient document by the userData field
        const patient = await PatientModel.findOne({ userData: userData });
        if (!patient) {
            return res.status(404).send('Patient not found');
        }

        // Send back the list of delivery addresses
        res.status(200).send(patient.deliveryAddresses);
    } catch (error) {
        console.error("Error retrieving addresses:", error);
        res.status(500).send(error);
    }
});
router.post('/setCurrentAddress', async (req, res) => {
    try {
        const { userData, currentAddress } = req.body;

        const patient = await PatientModel.findOne({ userData: userData });
        if (!patient) {
            return res.status(404).send('Patient not found');
        }

        patient.currentAddress = currentAddress;
        await patient.save();

        res.status(200).send('Current address updated successfully');
    } catch (error) {
        console.error("Error setting current address:", error);
        res.status(500).send(error);
    }
});

  module.exports = router;
