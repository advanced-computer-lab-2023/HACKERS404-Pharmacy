const PatientModel = require('../Models/Patient');
const UserModel = require("../Models/User");
const bcrypt = require('bcrypt');
const { default: mongoose } = require('mongoose');
const CartModel = require('../Models/Cart');


const registerPatient = async (req, res) => {
  try {
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(req.body.password, salt);
    const newUser = await UserModel.create({
      username: req.body.username,
      password: hashedPassword,
      userType: "Patient"
    });
    const newPatient = await PatientModel.create({
      userData: newUser._id,
      username: req.body.username,
      name: req.body.name,
      email: req.body.email,
      password: hashedPassword,
      dateOfBirth: req.body.dateOfBirth,
      gender: req.body.gender
      
    });
    // const patient = new PatientModel(req.body);
    // await patient.save();
    console.log(newPatient);
    res.status(201).send(newPatient);
  } catch (error) {
    console.error("Error saving patient:", error);
    res.status(400).send(error);
  }
}

const getCart = async (req,res) =>{
   
    try{
    const filter={};
    const all=await CartModel.find(filter);
    res.status(200).json(all);
    }catch(error){
       res.status(400).json({error:error.message});
    }
   
}

module.exports = {registerPatient, getCart};