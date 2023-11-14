// #Task route solution
const PharmacistModel = require('../Models/Pharmacist.js');
const PatientModel = require('../Models/Patient.js');
const MedicineModel = require('../Models/Medicine.js');
const userModel = require('../Models/User.js');
const { default: mongoose } = require('mongoose');
const AdminstratorModel = require('../Models/Admin.js');
const bcrypt = require('bcrypt');
const Medicine = require('../Models/Medicine.js');

const createAdmin = async (req, res) => {
   const { username, email, password } = req.body;

   try {
       // Generate a salt and hash the password
       const salt = await bcrypt.genSalt();
       const hashedPassword = await bcrypt.hash(password, salt);

       // Create a new user with the hashed password
       const newUser = await userModel.create({ 
           username, 
           password: hashedPassword, 
           userType: "Admin" 
       });

       // Create a new administrator record with the user's data
       const admin = await AdministratorModel.create({ 
           userData: newUser._id, 
           username, 
           email
           // No need to store the password again in the AdminstratorModel
       });

       console.log(admin);
       res.status(200).json(admin);
   } catch (error) {
       res.status(400).json({ error: error.message });
   }
};

const changeMyPassword = async (req, res) => {
   try {
     const { userid } = req.params;
     const { oldPassword, newPassword } = req.body;
 
     const user = await userModel.findById(userid);
     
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
      const pharmacistId = req.params.id; 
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
     const addMedicine = async (req, res) => {
      try {
          

          const Medicine = await MedicineModel.create({...req.body})
          res.status(201).json({ message: 'Medicine added', Medicine });
      } catch (error) {
          res.status(400).json({ error: error.message });
      }
  };
  const updateMedicine = async (req, res) => {
   try {
      console.log("entered");
      debugger;
       const { id } = req.params;
       const { Name, Price, Description, Details, Stock, Sales, Picture, Use } = req.body;
       console.log(req.body);
       const medicine = await Medicine.findByIdAndUpdate(id, {
           Name,
           Price,
           Description,
           Details,
           Stock,
           Sales,
           Picture,
           Use,
       }, { new: true });
       res.status(200).json({ message: 'Medicine updated successfully', medicine });
   } catch (error) {
      console.log(error.message);

       res.status(400).json({ error: error.message });
   }
};


module.exports = {getMedicine,getPatient, getPharmacist, createAdmin, removePharmacist, removePatient, changeMyPassword, addMedicine, updateMedicine};