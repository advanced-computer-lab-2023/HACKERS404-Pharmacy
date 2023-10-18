// #Task route solution
const PharmacistModel = require('../Models/Pharmacist.js');
const PatientModel = require('../Models/Patient.js');
const MedicineModel = require('../Models/Medicine.js');
const userModel = require('../Models/User.js');
const { default: mongoose } = require('mongoose');
const AdminstratorModel = require('../Models/Admin.js');

const createAdmin = async (req, res) => {
   const { username, password } = req.body; // Extract the username and password from the request body
   try {
      // Create a new adminstrator with the provided username and password
      const newUser = await userModel.create({username, password, userType: "Admin"});
      const admin = await AdminstratorModel.create({   userData: newUser._id,    username, password });
      res.status(200).json(admin);
   } catch (error) {
      res.status(400).json({ error: error.message });
   }
}

const removePharmacist = async (req, res) => {
   try {
      const pharmacistId = req.params.id; // Extract the pharmacist ID from the request parameters
      const deletedPharmacist = await PharmacistModel.findByIdAndDelete(pharmacistId);

      if (!deletedPharmacist) {
         return res.status(404).json({ message: 'Pharmacist not found' });
      }

      res.status(200).json({ message: 'Pharmacist removed Successfully' });
   } catch (error) {
      res.status(500).json({ error: error.message });
   }
}


const removePatient = async (req, res) => {
   try {
      const patientId = req.params.id; // Extract the patient ID from the request parameters
      const deletedPatient = await PatientModel.findByIdAndDelete(patientId);

      if (!deletedPatient) {
         return res.status(404).json({ message: 'Patient not found' });
      }

      res.status(200).json({ message: 'Patient removed Successfully' });
   } catch (error) {
      res.status(500).json({ error: error.message });
   }
}


const getPharmacist = async (req, res) => {
   
   try{
   const filter={};
   const all=await PharmacistModel.find(filter);
   res.status(200).json(all);
   }catch(error){
      res.status(400).json({error:error.message});
   }
  }
const getPatient = async (req, res) => {
   
    try{
    const filter={};
    const all=await PatientModel.find(filter);
    res.status(200).json(all);
    }catch(error){
       res.status(400).json({error:error.message});
    }
   }
const getMedicine = async (req, res) => {
   
      try{
      const filter={};
      const all=await MedicineModel.find(filter);
      res.status(200).json(all);
      }catch(error){
         res.status(400).json({error:error.message});
      }
     }


module.exports = {getMedicine,getPatient, getPharmacist, createAdmin, removePharmacist, removePatient};

