const express = require('express');
const OTP = require('../Models/Otp');
const User = require('../Models/User');
const router = express.Router();
const Patient = require('../Models/Patient');
const Admin = require('../Models/Admin');
const Pharmacist = require('../Models/Pharmacist');
const bcrypt = require('bcrypt');

const generateInsecureToken = () => {
  const crypto = require('crypto');
  return crypto.randomBytes(20).toString('hex');
};

router.post('/verify-otp', async (req, res) => {
  const { email, otp } = req.body;
  const lowerCaseEmail = email.toLowerCase();

  const numericOtp = parseInt(otp, 10);
  if (isNaN(numericOtp)) {
    return res.status(400).json({ success: false, message: 'OTP must be a number' });
  }

  try {
    const otpEntry = await OTP.findOne({ email: lowerCaseEmail, otp: numericOtp });
    if (!otpEntry) {
      return res.status(400).json({ success: false, message: 'Invalid or expired OTP' });
    }

    const tempToken = generateInsecureToken();
    await OTP.updateOne({ _id: otpEntry._id }, { resetToken: tempToken, resetTokenExpiry: Date.now() + 3600000 }); // 1 hour expiry

    res.json({ success: true, message: 'OTP verified successfully', tempToken: tempToken }); 
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/reset-password', async (req, res) => {
  const { email, password, resetToken } = req.body;
  const lowerCaseEmail = email.toLowerCase();

  try {
    await OTP.deleteOne({ email: lowerCaseEmail });

    const PharmacistAccount = await Pharmacist.findOne({ email: lowerCaseEmail });
    const patientAccount = await Patient.findOne({ email: lowerCaseEmail });
    const adminAccount = await Admin.findOne({ email: lowerCaseEmail });
    let userType;
    let userId;
    let id ;

    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(password, salt);

    if (adminAccount) {
      await Admin.updateOne({ email: lowerCaseEmail }, { password: hashedPassword });

      // Update password in User model for Admin
      await User.updateOne({ _id: adminAccount.userData }, { password: hashedPassword });

      userType = 'Admin';
      userId = adminAccount._id;
    } else if (PharmacistAccount || patientAccount) {
      const roleAccount = PharmacistAccount || patientAccount;
      const roleUpdate = roleAccount instanceof Pharmacist ?
        Pharmacist.updateOne({ email: lowerCaseEmail }, { password: hashedPassword }) :
        Patient.updateOne({ email: lowerCaseEmail }, { password: hashedPassword });

      await roleUpdate;
      await User.updateOne({ username: roleAccount.username }, { password: hashedPassword });

      userType = roleAccount instanceof Pharmacist ? 'Pharmacist' : 'Patient';
      userId = roleAccount._id;
      const user = await User.findOne({username: roleAccount.username });
      id = user._id;


    } else {
      return res.status(400).json({ success: false, message: 'No corresponding account found' });
    }

    res.json({
      success: true,
      message: 'Password updated successfully',
      userType: userType,
      ID: id,
      PatientId: userId
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;