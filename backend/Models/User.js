const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const userSchema = new Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    userType: {
        type: String,
        required: true,
        enum: ["Pharmacist", "Patient", "Admin", "Doctor"]
    }
});

const User = mongoose.model('User', userSchema, 'User');
module.exports = User;