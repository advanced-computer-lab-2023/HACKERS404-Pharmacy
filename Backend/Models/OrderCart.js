const mongoose = require('mongoose');

const orderCartSchema = new mongoose.Schema({
    orderId: {type: mongoose.Schema.ObjectId, required: true},
    cartItemId:{type: mongoose.Schema.ObjectId, required: true},

});

const OrderCart = mongoose.model('OrderCart', orderCartSchema,'OrderCart');

module.exports = OrderCart;

