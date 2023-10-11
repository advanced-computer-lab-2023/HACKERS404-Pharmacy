const express = require('express');
const router = express.Router();
const Pharmacist = require('../Models/Pharmacist');

router.post('/api/register-pharmacist', async (req, res) => {
  try {
    const pharmacist = new Pharmacist(req.body);
    await pharmacist.save();
    res.status(201).send(pharmacist);
  } catch (error) {
    console.error("Error saving pharmacist:", error);
    res.status(400).send(error);
  }
});

module.exports = router;
