// #Task route solution
const PharmacistModel = require('../Models/Pharmacist.js');
const PatientModel = require('../Models/Patient.js');
const { default: mongoose } = require('mongoose');
const AdminstratorModel = require('../Models/Adminstrator.js');

const createAdmin = async (req, res) => {
   const { username, password } = req.body; // Extract the username and password from the request body
   try {
      // Create a new adminstrator with the provided username and password
      const admin = await AdminstratorModel.create({ username, password });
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


/*
  const updateUser = async (req, res) => {
    try {
       const userId = req.params.id; // Extract the user ID from the request parameters
       const { Email, Hourlyrate, Affiliation } = req.body; // Extract the updates from the request body
 
       // Create an object to hold the fields to update
       const updatedFields = {};
 
       if (Email) {
          updatedFields.Email = Email;
       }
 
       if (Hourlyrate) {
          updatedFields.Hourlyrate = Hourlyrate;
       }
 
       if (Affiliation) {
          updatedFields.Affiliation = Affiliation;
       }
 
       // Find the user by ID and update the specified fields
       const user = await userModel.findByIdAndUpdate(userId, updatedFields, { new: true });
 
       if (!user) {
          return res.status(404).json({ message: 'User not found' });
       }
 
       res.status(200).json(user);
    } catch (error) {
       console.error(error);
       res.status(500).json({ error: "Failed to update user." });
    }
 };
 

  const deleteUser = async (req, res) => {
   try {
      const userId = req.params.id;
      const user = await userModel.deleteOne(userId);

      if (!user) {
         return res.status(404).json({ message: 'User not found' });
      }

     
      res.status(204).send(); 
   } catch (error) {
      res.status(500).json({ error: error.message });
   }
}

*/
module.exports = {getPatient, getPharmacist, createAdmin, removePharmacist, removePatient};