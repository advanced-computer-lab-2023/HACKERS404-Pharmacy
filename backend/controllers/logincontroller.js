const AdminModel = require('../Models/Admin');
const PharmacistModel = require('../Models/Pharmacist');
const PatientModel = require('../Models/Patient');
const UserModel = require('../Models/User');

const checkLogin = async (req, res) => {
    const { username, password } = req.body;

    try {
        let userType = null;
        user = await UserModel.findOne({ username });
        userType = user.userType;
        
        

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

            if (id !== undefined && password === user.password ) {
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

module.exports = checkLogin;
