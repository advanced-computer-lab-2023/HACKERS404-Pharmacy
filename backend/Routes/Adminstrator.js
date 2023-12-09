// #Task route solution
const PharmacistModel = require('../Models/Pharmacist.js');
const PatientModel = require('../Models/Patient.js');
const MedicineModel = require('../Models/Medicine.js');
const userModel = require('../Models/User.js');
const { default: mongoose } = require('mongoose');
const AdminstratorModel = require('../Models/Admin.js');
const bcrypt = require('bcrypt');
const Medicine = require('../Models/Medicine.js');
const createUser = async (username, password, userType) => {
   try {
     const salt = await bcrypt.genSalt();
     const hashedPassword = await bcrypt.hash(password, salt);
     return userModel.create({
       username: username,
       password: hashedPassword,
       userType: userType,
     });
   } catch (error) {
     console.error('Error creating user:', error);
     throw error; // Re-throw the error to be caught by the caller
   }
 };
 
 const createAdmin1 = async (username, password, email, userDataId) => {
   try {
     const salt = await bcrypt.genSalt();
     const hashedPassword = await bcrypt.hash(password, salt);
     return AdminstratorModel.create({
       username: username,
       password: hashedPassword,
       email: email,
       userData: userDataId,
     });
   } catch (error) {
     console.error('Error creating admin:', error);
     throw error; // Re-throw the error to be caught by the caller
   }
 };
 
 const createAdmin = async (req, res) => {
   try {
     const { username, password, email } = req.body;
 
     // Check for existing username or email
     const existingAdmin = await AdminstratorModel.findOne({ $or: [{ username }, { email }] });
     if (existingAdmin) {
       if (existingAdmin.username === username) {
         return res.status(400).json({ message: 'Username already exists' });
       } else if (existingAdmin.email === email) {
         return res.status(400).json({ message: 'Email already exists' });
       }
     }
 
     // Create a new user with userType set to 'Admin'
     const newUser = await createUser(username, password, 'Admin');
 
     // Create a new admin with the user's ID and other data
     await createAdmin1(username, password, email, newUser._id);
 
     res.status(201).json({ message: 'Admin added' });
   } catch (error) {
     console.error('Error creating admin:', error);
     res.status(500).json({ message: 'Internal server error. Try again later.' });
   }
 };
 
 







const changeMyPassword = async (req, res) => {
   try {
     const userId = req.params.userid;
     const { oldPassword, newPassword } = req.body;
 
     const user = await userModel.findById(userId);
     const isMatch = await bcrypt.compare(oldPassword, user.password);
 
     if (!isMatch) {
       return res.status(200).json({ message: 'Old password does not match' });
     }
 
     const isStrongPassword = checkPasswordStrength(newPassword);
     if (!isStrongPassword) {
       return res.status(200).json({ message: 'New password is not strong enough' });
     }
 
     const salt = await bcrypt.genSalt();
     const hashedPassword = await bcrypt.hash(newPassword, salt);
     switch(user.userType){
      case "Admin":
         const admin = await AdminstratorModel.findOne({ username: user.username });
         admin.password = hashedPassword;
         await admin.save();
         break;
      case "Patient": 
         const patient = await PatientModel.findOne({ username: user.username });
         patient.password = hashedPassword;
         await patient.save();
         break;
      case "Pharmacist": 
         const pharmacist = await PharmacistModel.findOne({ username: user.username });
         pharmacist.password = hashedPassword;
         await pharmacist.save();
         break;
     }
     user.password = hashedPassword;
     await user.save();
 
     res.status(200).json({ message: 'Password changed successfully' });
   } catch (error) {
     res.status(500).json({ error: error.message });
   }
 };
function checkPasswordStrength(password) {
   const hasUppercase = /[A-Z]/.test(password);
   const hasLowercase = /[a-z]/.test(password);
   const hasNumber = /\d/.test(password);
   const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
   const hasValidLength = password.length >= 8;
 
   return hasUppercase && hasLowercase && hasNumber && hasSpecialChar && hasValidLength;
 }

const removePharmacist = async (req, res) => {
   try {
      const pharmacistId = req.params.id; // Extract the pharmacist ID from the request parameters
      const deletedPharmacist = await PharmacistModel.findByIdAndDelete(pharmacistId);
      const user = await userModel.findByIdAndDelete(  deletedPharmacist.userData)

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
      const user = await userModel.findByIdAndDelete(  deletedPatient.userData)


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
     const addMedicine = async (req, res) => {
      try {
        const { Name, Price, Description, Details, Stock, Sales, Picture, Use } = req.body;
    
        // Perform validation checks here if needed
    
        const medicine = await MedicineModel.create({
          Name,
          Price,
          Description,
          Details,
          Stock,
          Sales,
          Picture,
          Use,
        });
    
        res.status(201).json({ message: 'Medicine added', medicine });
      } catch (error) {
        res.status(400).json({ error: error.message });
      }
    };
    
    const updateMedicine = async (req, res) => {
      try {
        const { id } = req.params;
        const { Name, Price, Description, Details, Stock, Sales, Picture, Use } = req.body;
    
        // Perform validation checks here if needed
    
        const medicine = await Medicine.findByIdAndUpdate(
          id,
          {
            Name,
            Price,
            Description,
            Details,
            Stock,
            Sales,
            Picture,
            Use,
          },
          { new: true }
        );
    
        if (!medicine) {
          return res.status(404).json({ error: 'Medicine not found' });
        }
    
        res.status(200).json({ message: 'Medicine updated successfully', medicine });
      } catch (error) {
        console.error(error.message);
        res.status(400).json({ error: error.message });
      }
    };

    const archiveMedicine = async (req, res) => {
      try {
        const  medicineId = req.params.id; // Assuming you pass the medicineId in the request parameters
    
        // Check if the medicine with the given ID exists
        const existingMedicine = await Medicine.findById(medicineId);
        if (!existingMedicine) {
          return res.status(404).json({ message: 'Medicine not found' });
        }
    
        // Update the status to 'Inactive'
        const updatedMedicine = await Medicine.updateOne(
          { _id: medicineId },
           { Status: 'Inactive' } 
        );
    
        // Check if the update was successful
        if (updatedMedicine) {
          return res.status(200).json({ message: 'Medicine archived successfully' });
        } else {
          return res.status(500).json({ message: 'Failed to archive medicine' });
        }
      } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal server error' });
      }
    };

    const unArchiveMedicine = async (req, res) => {
      try {
        const  medicineId = req.params.id; // Assuming you pass the medicineId in the request parameters
    
        // Check if the medicine with the given ID exists
        const existingMedicine = await Medicine.findById(medicineId);
        if (!existingMedicine) {
          return res.status(404).json({ message: 'Medicine not found' });
        }
    
        // Update the status to 'Inactive'
        const updatedMedicine = await Medicine.updateOne(
          { _id: medicineId },
           { Status: 'Active' } 
        );
    
        // Check if the update was successful
        if (updatedMedicine) {
          return res.status(200).json({ message: 'Medicine archived successfully' });
        } else {
          return res.status(500).json({ message: 'Failed to archive medicine' });
        }
      } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal server error' });
      }
    };






    
    


module.exports = {unArchiveMedicine, archiveMedicine, getMedicine,getPatient, getPharmacist, createAdmin, removePharmacist, removePatient, changeMyPassword, addMedicine, updateMedicine};

