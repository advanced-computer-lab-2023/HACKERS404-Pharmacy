// #Task route solution
const PharmacistModel = require('../Models/Pharmacist.js');
const PatientModel = require('../Models/Patient.js');
const { default: mongoose } = require('mongoose');
/*
const createUser = async(req,res) => {
   const {username,name,email,password,dateOfBirth, hourlyRate, affiliation, educationalBackground}=req.body;
   try{
   const user = await PharmacistModel.create({username,name,email,password,dateOfBirth, hourlyRate, affiliation, educationalBackground});
   res.status(200).json(user);
}catch(error){
   res.status(400).json({error:error.message});
}
}
*/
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
module.exports = {getPatient, getPharmacist};