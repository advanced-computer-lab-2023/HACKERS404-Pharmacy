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
    },
    password: {
        type: String,
        required: true
    }
});
const Admin = mongoose.model('Admin', adminSchema, "Admin");
module.exports = Admin;
