const PatientModel = require('../Models/Patient');
const UserModel = require("../Models/User");
const OrderModel = require("../Models/Order");
const CartModel = require("../Models/Cart");

const bcrypt = require('bcrypt');
const { default: mongoose } = require('mongoose');
const CartModel = require('../Models/Cart');


const registerPatient = async (req, res) => {
  try {
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(req.body.password, salt);
    const newUser = await UserModel.create({
      username: req.body.username,
      password: hashedPassword,
      userType: "Patient"
    });
    const newPatient = await PatientModel.create({
      userData: newUser._id,
      username: req.body.username,
      name: req.body.name,
      email: req.body.email,
      password: hashedPassword,
      dateOfBirth: req.body.dateOfBirth,
      gender: req.body.gender
      
    });
    // const patient = new PatientModel(req.body);
    // await patient.save();
    console.log(newPatient);
    res.status(201).send(newPatient);
  } catch (error) {
    console.error("Error saving patient:", error);
    res.status(400).send(error);
  }
}

const getCart = async (req,res) =>{
   
    try{
    const filter={};
    const all=await CartModel.find(filter);
    res.status(200).json(all);
    }catch(error){
       res.status(400).json({error:error.message});
    }
   
}

const removeItemFromCart = async (req, res) => {
  try {
    const itemId = req.params.itemId;
    const cartId = req.params.cartId;
    const cart = await CartModel.findById(cartId);
    if (!cart) {
      return res.status(404).send("Cart not found");
    }
    const itemIndex = cart.items.findIndex((item) => item._id == itemId);
    if (itemIndex === -1) {
      return res.status(404).send("Item not found in cart");
    }
    const item = cart.items[itemIndex];
    cart.items.splice(itemIndex, 1);
    await cart.save();
    res.status(200).send(item);
  } catch (error) {
    console.error("Error removing item from cart:", error);
    res.status(400).send(error);
  }
};




const incrementCartAmount = async (req, res) => {
  try {
    const cartId = req.params.cartId;
    const cart = await CartModel.findById(cartId);
    if (!cart) {
      return res.status(404).send("Cart not found");
    }
    cart.amount += 1;
    await cart.save();
    res.status(200).send(cart);
  } catch (error) {
    console.error("Error incrementing cart amount:", error);
    res.status(400).send(error);
  }
};

const decrementCartAmount = async (req, res) => {
  try {
    const cartId = req.params.cartId;
    const cart = await CartModel.findById(cartId);
    if (!cart) {
      return res.status(404).send("Cart not found");
    }
    cart.amount -= 1;
    await cart.save();
    res.status(200).send(cart);
  } catch (error) {
    console.error("Error decrementing cart amount:", error);
    res.status(400).send(error);
  }
};

const getDeliveryAddresses = async (req, res) => {
  try {
    const patientId = req.params.patientId;
    const patient = await PatientModel.findById(patientId);
    if (!patient) {
      return res.status(404).send("Patient not found");
    }
    const deliveryAddresses = patient.deliveryAddresses;
    res.status(200).send(deliveryAddresses);
  } catch (error) {
    console.error("Error getting delivery addresses:", error);
    res.status(400).send(error);
  }
};

const createOrder = async (req, res) => {
  try {
    const { totalPrice, status } = req.body;
    const patientId = req.params.patientId;
    const patient = await PatientModel.findById(patientId);
    if (!patient) {
      return res.status(404).send("Patient not found");
    }
    const order = new OrderModel({
      patient: patientId,
      totalPrice: totalPrice,
      status: status,
      items: [],
    });
    await order.save();
    res.status(201).send(order);
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(400).send(error);
  }
};



const getOrder = async (req, res) => {
  try {
    const orderId = req.params.orderId;
    const order = await OrderModel.findById(orderId);
    if (!order) {
      return res.status(404).send("Order not found");
    }
    res.status(200).send(order);
  } catch (error) {
    console.error("Error getting order:", error);
    res.status(400).send(error);
  }
};



const stripe = require('stripe')('your_secret_key_here');

const payOrder = async (req, res) => {
  try {
    const orderId = req.params.orderId;
    const order = await OrderModel.findById(orderId);
    if (!order) {
      return res.status(404).send("Order not found");
    }
    const patientId = req.params.patientId;
    const patient = await PatientModel.findById(patientId);
    if (!patient) {
      return res.status(404).send("Patient not found");
    }
    const paymentMethod = req.body.paymentMethod;
    if (paymentMethod === 'wallet') {
      if (patient.Wallet < order.totalPrice) {
        return res.status(400).send("Not enough funds in wallet");
      }
      patient.Wallet -= order.totalPrice;
      await patient.save();
      await order.save();
      res.status(200).send(order);
    } else if (paymentMethod === 'credit_card') {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: order.totalPrice * 100,
        currency: 'usd',
        payment_method_types: ['card'],
      });
      order.paymentIntentId = paymentIntent.id;
      await order.save();
      res.status(200).send(paymentIntent.client_secret);
    } else {
      order.status = 'pending';
      await order.save();
      res.status(200).send(order);
    }
  } catch (error) {
    console.error("Error paying order:", error);
    res.status(400).send(error);
  }
};


const addDeliveryAddress = async (req, res) => {
  try {
    const patientId = req.params.patientId;
    const patient = await PatientModel.findById(patientId);
    if (!patient) {
      return res.status(404).send("Patient not found");
    }
    const newAddress = req.body.address;
    patient.deliveryAddresses.push(newAddress);
    await patient.save();
    res.status(200).send(patient.deliveryAddresses);
  } catch (error) {
    console.error("Error adding delivery address:", error);
    res.status(400).send(error);
  }
};


module.exports = {registerPatient, getCart, removeItemFromCart, incrementCartAmount, decrementCartAmount,  getDeliveryAddresses,  getOrder, createOrder, payOrder, addDeliveryAddress};
