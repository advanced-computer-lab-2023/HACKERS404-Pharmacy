const AdminModel = require('../Models/Admin');
const PharmacistModel = require('../Models/Pharmacist');
const PatientModel = require('../Models/Patient');
const UserModel = require('../Models/User');
const { default: mongoose } = require('mongoose');
const bcrypt = require('bcrypt')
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
        let userType = null;
        user = await UserModel.findOne({ username });
        userType = user.userType;
        
       

        const token = createToken(user.username);

        res.cookie('session-token', token, {
            httpOnly: true,
            sameSite: 'none', // this sets the SameSite attribute
            secure: true, // this is required when SameSite is 'none'
            maxAge: maxAge *1000 // this sets the cookie to expire after 1 hour
          });
    
        

        if (user) {
            let id;
            if (userType === "Patient") {
                const patient = await PatientModel.findOne({ userData: user._id });
                id = patient._id;
            } else if (userType === "Pharmacist") {
                const pharmacist = await PharmacistModel.findOne({ userData: user._id });
                if (pharmacist) {
                    id = pharmacist._id;
                }
            }else if (userType === "Admin") {
                    const admin = await AdminModel.findOne({ userData: user._id });
                    if (admin) {
                        id = admin._id;
                    }
                
            }

            if (id !== undefined &&  bcrypt.compare( user.password,password)  ) {
                console.log(user, token);
                res.status(200).json({ message: 'Login successful', userType, ID: id });
            } else {
                res.status(401).json({ message: 'Invalid credentials' });
            }
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const logout = async (req, res) => {
    const token = createToken();
    res.cookie('jwt', token, { httpOnly: true, maxAge: 2 });
    res.status(401).json({message:"Logged Out Successfully"})
};



module.exports = {checkLogin, logout};
