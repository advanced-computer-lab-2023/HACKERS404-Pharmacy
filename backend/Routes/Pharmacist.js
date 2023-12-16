const Order = require('../Models/Order');
const PharmacistModel = require('../Models/Pharmacist');
const UserModel = require("../Models/User");
const bcrypt = require('bcrypt');
const { default: mongoose } = require('mongoose');

const getUnapprovedPharmacists = async (req, res) => {
  try {
    const pharmacists = await PharmacistModel.find({ status: 'pending' });
    res.json(pharmacists);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

const approvePharmacist = async (req, res) => {
  try {
    const pharmacist = await PharmacistModel.findById(req.params.id);
    if (!pharmacist) {
      return res.status(404).json({ error: 'Pharmacist not found' });
    }
    pharmacist.status = 'approved';
    await pharmacist.save();
    res.json({ message: 'Pharmacist approved', pharmacist });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

const rejectPharmacist = async (req, res) => {
  try {
    const pharmacist = await PharmacistModel.findById(req.params.id);
    if (!pharmacist) {
      return res.status(404).json({ error: 'Pharmacist not found' });
    }
    pharmacist.status = 'rejected';
    await pharmacist.save();
    res.json({ message: 'Pharmacist rejected', pharmacist });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

const registerPharmacist = async (req, res) => {
  try {
    // Check if username and password are provided in the request body
    if (!req.body.username || !req.body.password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    // Generate a salt for password hashing
    const salt = await bcrypt.genSalt();

    // Hash the password using the generated salt
    const hashedPassword = await bcrypt.hash(req.body.password, salt);

    // Check if the username already exists
    const existingEntity = await PharmacistModel.findOne({ username: req.body.username });
    if (existingEntity) {
      return res.status(409).json({ error: 'Username already exists' });
    }

    // Create a new user with the hashed password and pharmacist details
    const newUser = await UserModel.create({
      username: req.body.username,
      password: hashedPassword,
      userType: "Pharmacist"
    });

    // Create a new pharmacist with user data and additional pharmacist details
    const newPharmacist = await PharmacistModel.create({
      userData: newUser._id,
      username: req.body.username,
      name: req.body.name,
      email: req.body.email,
      password: hashedPassword,
      dateOfBirth: req.body.dateOfBirth,
      hourlyRate: req.body.hourlyRate,
      affiliation: req.body.affiliation,
      educationalBackground: req.body.educationalBackground,
      status: "pending",
      idDocument: req.files.idDocument[0].path,
      medicalLicense: req.files.medicalLicense[0].path,
      medicalDegree: req.files.medicalDegree[0].path
    });

    console.log(newPharmacist);
    
    // Send the newly created pharmacist as a response
    res.status(201).send(newPharmacist);
  } catch (error) {
    console.error("Error saving pharmacist:", error);
    res.status(400).send(error);
  }
};

const viewPharmacistWallet = async (req, res) => {
  try {
    const pharmacist = await PharmacistModel.findById(req.params.id);
    if (!pharmacist) {
      return res.status(404).json({ error: 'Pharmacist not found' });
    }

    res.status(200).json({message: "Pharmacist wallet", walletBalance: pharmacist.walletBalance});

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

const updatePharmacistWallet = async (req, res) => {
  try {
    const pharmacist = await PharmacistModel.findById(req.params.id);
    if (!pharmacist) {
      return res.status(404).json({ error: 'Pharmacist not found' });
    }

    pharmacist.wallet += pharmacist.hourlyRate * req.body.hours;
    await pharmacist.save();
    res.status(200).json({message: "Pharmacist wallet updated", wallet: pharmacist.wallet});

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

const getSalesReport = async (res) => {
  try{
    const orders = await OrderModel.find({status: "Delivered"});
    if (!orders) {
      return res.status(404).json({ error: 'No orders found' });
    }

    

    return res.status(200).json({message: "Sales", orders});

  }
catch (error) {
  console.error(error);
  res.status(500).json({ error: 'Internal Server Error' });
}
};

const filterSalesReport = async (req, res) => {
  try{
    const {patientID} = req.params;
    const {date, medicine} = req.query;
    const filters = {patientID: patientID};
    if(date) filters.date = date;
    if(medicine) filters.medicine = medicine;
    const filteredPrescriptions = await PrescritptionModel.find(filters);
    res.status(200).json(filteredPrescriptions);
}catch(error){
    res.status(400).send(error);
}
};

module.exports = {registerPharmacist, getUnapprovedPharmacists, approvePharmacist, rejectPharmacist
  , viewPharmacistWallet, updatePharmacistWallet
  , getSalesReport, filterSalesReport};