const mongoose = require("mongoose");

const mongoose = require("mongoose");

const cartItemSchema = new mongoose.Schema({
    medicineStockId: { 
        type: mongoose.Schema.ObjectId, 
        required: true 
    },
    amount: { type: Number, required: true },
    price: { 
        type: Number,
        required: true,
        get: function() {
            return this.amount * this.medicineStockId.price;
        }
    }
});

const CartItem = mongoose.model('CartItem', cartItemSchema, 'CartItem');

module.exports = CartItem;



