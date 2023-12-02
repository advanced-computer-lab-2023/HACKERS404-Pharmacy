
const mongoose = require('mongoose');

const medicineStockSchema = new mongoose.Schema({
    picture: {type: String, required: false},
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: {type: String, required: true},
    details: {type: String, required: true},
    stock: {type: Number, required: true}});


    const MedicineStock = mongoose.model('MedicineStock', medicineStockSchema,'MedicineStock');

    module.exports = MedicineStock;


