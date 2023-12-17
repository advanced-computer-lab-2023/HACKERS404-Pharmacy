const PatientModel = require('../Models/Patient');
const UserModel = require("../Models/User");
const OrderModel = require("../Models/Order");
const CartModel = require("../Models/Cart");
const MedicineModel = require("../Models/Medicine");
const bcrypt = require('bcrypt');
const { default: mongoose } = require('mongoose');
const Order = require('../Models/Order');
const Pharmacist = require('../Models/Pharmacist');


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
      gender: req.body.gender,
      mobileNumber: req.body.mobileNumber,
      emergencyContactFullName: req.body.emergencyContactFullName,
      emergencyContactMobileNumber: req.body.emergencyContactMobileNumber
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

const getPatientWallet = async (req, res) => {
  try {
    const patientId = req.params.id;
    const patient = await PatientModel.findById(patientId);

    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    const wallet = patient.walletBalance;

    return res.status(200).json({ Wallet: wallet });
  }
  catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

const getPatientCurrentAddress = async (req, res) => {
  try {
    const patientId = req.params.id;
    const patient = await PatientModel.findById(patientId);

    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }

    const address = patient.currentAddress;

   return  res.status(200).json({ Adress: address });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};




const createCart = async (req, res) => {
  try {
    const { name, price, description, details, stock, sales, picture, use, amount, patientid } = req.body;

    // Check if a cart item with the same name and patientid already exists
    const existingCartItem = await CartModel.findOne({ name: name, patientid: patientid });

    if (existingCartItem) {
      // If the item exists, update the amount by incrementing it by 1
      existingCartItem.amount += 1;
      await existingCartItem.save();
      res.status(200).json({ message: 'Cart item updated successfully', cartItem: existingCartItem });
    } else {
      // If the item doesn't exist, create a new cart item
      const cartItem = await CartModel.create({
        name,
        price,
        description,
        details,
        stock,
        sales,
        picture,
        use,
        amount,
        patientid,
      });

      res.status(201).json({ message: 'Cart item created successfully', cartItem });
    }
  } catch (error) {
    console.error(error);

    // Handle different types of errors and return appropriate responses
    if (error.name === 'ValidationError') {
      // Handle validation errors
      const validationErrors = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ error: validationErrors });
    }

    // For other errors, return a generic 500 status
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

const getCart = async (req,res) =>{
   
    try{
    const patientid = req.params.id;
    const all=await CartModel.find({patientid});
    res.status(200).json(all);
    }catch(error){
       res.status(400).json({error:error.message});
    }
   
}

const removeItemFromCart = async (req, res) => {
  try {
    const cartId = req.params.cartid;
    const cart = await CartModel.findById(cartId);
    if (!cart) {
      return res.status(404).send("Cart not found");
    }
    const cart1 = await CartModel.findByIdAndDelete(cartId)
    
    
    res.status(200).send(cart1);
  } catch (error) {
    console.error("Error removing item from cart:", error);
    res.status(400).send(error);
  }
};

const incrementCartAmount = async (req, res) => {
  try {
    const cartId = req.params.id;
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
    const cartId = req.params.id;
    const cart = await CartModel.findById(cartId);
    if (!cart) {
      return res.status(404).send("Cart not found");
    }
    cart.amount -= 1;
    if(cart.amount === 0){
        await CartModel.findByIdAndDelete(cartId);
    }
    await cart.save();
    res.status(200).send(cart);
  } catch (error) {
    console.error("Error decrementing cart amount:", error);
    res.status(400).send(error);
  }
};



const removeOrder = async (req, res) => {
  try {
    const orderId = req.params.id;

    // Find and remove the order by ID
    const order = await OrderModel.findById(orderId);
    const cart = order.cartItems;
    let total;

    
 
    const removedOrder = await OrderModel.findById(orderId);

    if (removedOrder) {
      cart.forEach(async (cart) => {
        const medicine = await MedicineModel.findById(cart.medicineid);
        medicine.Stock += cart.amount;
      });
  
      cart.forEach(async (cart) => {
         total += cart.price * cart.amount;
      }); 
  
      if (order.paymentMethod === 'wallet' || order.paymentMethod === 'credit_card') {
        const patient = await PatientModel.findById(order.patientid);
        patient.walletBalance += total;
        await patient.save();
      }

      removeOrder.Status = 'Cancelled';

      return res.status(200).json({ message: 'Order cancelled successfully' });

    } else {
      // If the order with the given ID is not found, return a 404 status
      return res.status(404).json({ error: 'Order not found' });
    }
  } catch (error) {
    console.error(error);

    // Handle different types of errors and return appropriate responses
    if (error.name === 'CastError') {
      // Handle invalid ObjectId in the request
      return res.status(400).json({ error: 'Invalid Order ID' });
    }

    // For other errors, return a generic 500 status
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

const createOrder = async (req, res) => {
  try {
    const { orderNumber, date, address, cartItems, price, patientid, status } = req.body;

    // Validate that required fields are provided
    if (!orderNumber || !date|| !address || !cartItems || !price || !patientid || !status) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Create the order
    const order = await OrderModel.create({
      orderNumber,
      date,
      address,
      cartItems,
      price,
      patientid,
      status: 'Pending', // Default status
    });

    res.status(201).json({ message: 'Order created successfully', order });
  } catch (error) {
    console.error(error);

    // Handle different types of errors and return appropriate responses
    if (error.name === 'ValidationError') {
      // Handle validation errors
      const validationErrors = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ error: validationErrors });
    }

    // For other errors, return a generic 500 status
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

const getOrders = async (req, res) => {
  try {
    const patientId = req.params.patientId;
    const orders = await OrderModel.find({ patientid: patientId , status: 'Delivered'});
    if (!orders) {
      return res.status(404).json({ error: 'No orders found' });
    }else{
    res.status(200).json({message: "Here are all the orders.",  orders });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

const getCurrentOrders = async (req, res) => {
  try {
    const patientId = req.params.patientId;
    const orders = await OrderModel.find({ patientid: patientId, status: 'Pending' || 'Processing' || 'Shipped' });
    res.status(200).json({ orders });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

/*const payOrder = async (req, res) => {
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
      if (patient.walletBalance < order.totalPrice) {
        return res.status(400).send("Not enough funds in wallet");
      }
      patient.walletBalance -= order.totalPrice;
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
};*/

const payOrderWithWallet = async (req, res) => {
  try{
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

    if (patient.walletBalance < order.totalPrice) {
      return res.status(400).send("Not enough funds in wallet");
    }
    else{
      patient.walletBalance -= order.totalPrice;
    }

    await patient.save();
    await order.save();
    res.status(200).send(order);
  }
    catch(error){
      console.error("Error paying order:", error);
      res.status(400).send(error);
    }
    
  };

const payOrderWithCreditCard = async (req, res) => {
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

      const paymentIntent = await stripe.paymentIntents.create({
        amount: order.totalPrice * 100,
        currency: 'EGP',
        payment_method_types: ['card'],
      });
      order.paymentIntentId = paymentIntent.id;
      await order.save();
      res.status(200).send(paymentIntent.client_secret);
    }
      catch (error) {
        console.error("Error paying order:", error);
        res.status(400).send(error);
      }
    };

const payOrderWithCashOnDelivery = async (req, res) => {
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
    order.status = 'pending';
    await order.save();
    res.status(200).send(order);

  } catch (error) {
    
    console.error("Error paying order:", error);
    res.status(400).send(error);
  }
};

const getPatientMedicine = async (req, res) => {
  try {
    const filter = { Status: 'Active' }; // Assuming 'Active' is the value for active medicines
    const activeMedicines = await MedicineModel.find(filter);
    res.status(200).json(activeMedicines);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const checkoutOrder = async (req, res) => {
  try {
    const patientId = req.params.id;
    const cart = await CartModel.find({ patientid: patientId });
    const patient = await PatientModel.findById(patientId);
    const address = patient.address;
    
    const pharmacists = await PharmacistModel.find();


    

    const totalPrice = () => {
      let total = 0;
      cart.forEach((item) => {
        total += item.price * item.amount;
      });
      return total;
    };

    const order = await OrderModel.create({
      orderNumber: 1,
      date: Date.now(),
      address: address,
      cartItems: cart,
      price: totalPrice(),
      patientid: patientId,
      status: 'Delivered',
    });



    // Update medicine stock
    for (const cartItem of cart) {
      const medicine = await MedicineModel.findById(cartItem.medicineid);
      let notificationMessage;
    
      if (!medicine) {
        console.error(`Medicine not found for ID: ${cartItem.medicineid}`);
        continue; // Skip to the next iteration if medicine is not found
      }
    
      notificationMessage = `Medicine ${medicine.Name} is officially out of stock.`;
    
      if (medicine) {
        medicine.Stock -= cartItem.amount;
        await medicine.save();
      }
    
      if (medicine.Stock === 0) {
        for (const pharmacist of pharmacists) {
          const email = pharmacist.email;
          await sendEmail(email, 'Medicine out of stock', notificationMessage);
        }
      }
    }
    
    

    await OrderModel.push(order);
    await CartModel.deleteMany({ patientid: patientId });
    res.status(200).json({ message: 'Order created successfully', order });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};



const getOrderbyId = async (req, res) => {
    try{
      const orderId = req.params.id;
      const order = await OrderModel.findById(orderId);
      if (!order) {
        return res.status(404).json("Order not found");
      }
      else{
        res.status(200).json(order);
      }
    }
    catch(error)
    {
      console.error(error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
    
};



const getMedicineAlternatives = async(req, res) =>{
  try{
       const medicineId = req.params.id;
       const medicine = await MedicineModel.find(medicineId);
       const medicineMainActive = medicine.MainActiveIngredient;

       const alternatives = await MedicineModel.find(medicineMainActive);
       res.status(200).json(alternatives);
  }catch(error){
    console.error(error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}

const addPrescriptionMedicineToCart = async (req, res) => {
  try{
    const { name, price, description, details, stock, sales, picture, use, amount, patientid } = req.body;

    // Check if a cart item with the same name and patientid already exists
    const existingCartItem = await CartModel.findOne({ name: name, patientid: patientid });

    if (existingCartItem) {
      // If the item exists, update the amount by incrementing it by 1
      existingCartItem.amount += 1;
      await existingCartItem.save();
      res.status(200).json({ message: 'Cart item updated successfully', cartItem: existingCartItem });
    } else {
      // If the item doesn't exist, create a new cart item
      const cartItem = await CartModel.create({
        name,
        price,
        description,
        details,
        stock,
        sales,
        picture,
        use,
        amount,
        patientid,
      });

      res.status(201).json({ message: 'Cart item created successfully', cartItem });
    }
  }
  catch(error){
    console.error(error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

const getPrescriptions = async (req, res) =>{
  try{
    const patientId = req.params.id;
    const prescriptions = await PrescriptionModel.find({patientID: patientId});

    if(!prescriptions){
          return res.status(400).json('There are no Prescriptions')
    }

    return res.status(200).json({message: 'Prescriptions List: ', prescriptions})
  }
  catch(error){
         console.error(error);
         return res.status(500).json({ error: 'Internal Server Error' });

  }
  
}


module.exports = {registerPatient, getPatientWallet, getPatientCurrentAddress
  , createCart , getCart, removeItemFromCart, incrementCartAmount, decrementCartAmount
  ,createOrder, getOrders,removeOrder,  getOrderbyId,  getCurrentOrders, checkoutOrder
, payOrderWithWallet, payOrderWithCreditCard, payOrderWithCashOnDelivery
, getPatientMedicine, getMedicineAlternatives, addPrescriptionMedicineToCart, getPrescriptions};
