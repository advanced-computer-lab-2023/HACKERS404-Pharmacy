const AdminModel = require('../Models/Admin');
const PharmacistModel = require('../Models/Pharmacist');
const PatientModel = require('../Models/Patient');
const UserModel = require('../Models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// create json web token
const maxAge = 3 * 24 * 60 * 60;
const createToken = (name) => {
    return jwt.sign({ name }, 'supersecret', {
        expiresIn: maxAge
    });
};

const checkLogin = async (req, res) => {
    const { username, password } = req.body;

    try {

        const user = await UserModel.findOne({ username });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        let userType = user.userType;


        const isPasswordCorrect = await bcrypt.compare(password, user.password);

        if (!isPasswordCorrect) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }


        const token = createToken(user.username);

        res.cookie('jwt', token, {
            httpOnly: true,
            sameSite: 'none', // this sets the SameSite attribute
            secure: true, // this is required when SameSite is 'none'
            maxAge: maxAge * 1000 // this sets the cookie to expire after 1 hour
        });

        var id;
        if (user) {
           
            if (userType === "Patient") {
                const patient = await PatientModel.findOne({ userData: user._id });
                id = patient._id;
            } else if (userType === "Pharmacist") {
                const pharmacist = await PharmacistModel.findOne({ userData: user._id });
                if (pharmacist) {
                  if (pharmacist.status === 'pending') {
                    return res.status(200).json({ message: 'Your application to join the platform is pending' });
                  } else if (pharmacist.status === 'rejected') {
                    return res.status(200).json({ message: 'Your application to join the platform has been rejected' });
                  }
                  id = pharmacist.id;
                }
              }else if (userType === "Admin") {
                    const admin = await AdminModel.findOne({ userData: user._id });
                    if (admin) {
                        id = admin._id;
                    }
            }
        } 
        

        console.log(user, token);
        res.status(200).json({ message: 'Login successful', userType: user.userType, ID:id, userId: user._id, token: token });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};


const logout = async (req, res) => {
    res.clearCookie('jwt');
    res.status(200).json({message:"Logged Out Successfully"})
};

module.exports = {checkLogin, logout};

