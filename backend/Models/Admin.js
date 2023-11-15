const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const adminSchema = new Schema({
    userData: {
        type: mongoose.Types.ObjectId,
        required: true,
        ref: "User"
    },
    username: {
        type: String,
        required: true
    },email: {
        type: String,
        required: false,
        unique: true,
        match: [/.+@.+\..+/, "Please enter a valid email address"], 
    },
    password: {
        type: String,
        required: true
    }

});
const Admin = mongoose.model('Admin', adminSchema, "Admin");
module.exports = Admin;
