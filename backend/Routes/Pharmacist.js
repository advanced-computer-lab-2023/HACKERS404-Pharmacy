const PharmacistModel = require('../Models/Pharmacist');
const UserModel = require("../Models/User");
const bcrypt = require('bcrypt');
const { default: mongoose } = require('mongoose');



const registerPharmacist = async (req, res) => {
  try {

    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(req.body.password, salt);

    const newUser = await UserModel.create({
      username: req.body.username,
      password: hashedPassword,
      userType: "Pharmacist"
    });
    const newPharmacist = await PharmacistModel.create({
      userData: newUser._id,
      username: req.body.username,
      name: req.body.name,
      email: req.body.email,
      password: hashedPassword,
      dateOfBirth: req.body.dateOfBirth,
      hourlyRate: req.body.hourlyRate,
      affiliation: req.body.affiliation,
      educationalBackground: req.body.educationalBackground
    });
    // const Pharmacist = new PharmacistModel(req.body);
    // await Pharmacist.save();
    console.log(newPharmacist);
    res.status(201).send(newPharmacist);
  } catch (error) {
    console.error("Error saving pharmacist:", error);
    res.status(400).send(error);
  }
};

module.exports = {registerPharmacist};