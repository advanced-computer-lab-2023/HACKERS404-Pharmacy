const express = require('express');
const router = express.Router();
const PharmacistModel = require('../Models/Pharmacist');
const UserModel = require("../Models/User");

router.post('/api/register-pharmacist', async (req, res) => {
  try {
    const newUser = await UserModel.create({
      username: req.body.username,
      password: req.body.password,
      userType: "Pharmacist"
    });
    const newPharmacist = await PharmacistModel.create({
      userData: newUser._id,
      username: req.body.username,
      name: req.body.name,
      email: req.body.email,
      password: req.body.password,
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
});

module.exports = router;