

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const multer = require('multer');
const path = require('path');


const {registerPatient,removeOrder,getPatientCurrentAddress,createCart, getCart,createOrder, removeItemFromCart, incrementCartAmount, decrementCartAmount, getOrders,payOrderWithCashOnDelivery, payOrderWithCreditCard, payOrderWithWallet, getOrderbyId, getCurrentOrders, checkoutOrder, getPatientMedicine, getMedicineAlternatives, getPatientWallet, getPrescriptions, addPrescriptionMedicineToCart} = require('./Routes/Patient');
const { getUnapprovedPharmacists, approvePharmacist, rejectPharmacist, viewPharmacistWallet, updatePharmacistWallet, filterSalesReport, getSalesReport} = require('./Routes/Pharmacist');
const {checkLogin, logout} = require('./controllers/logincontroller');
const {requireAuth} = require('./MiddleWare/authinticationMiddleWare');
const { getMedicine,getPharmacist, getPatient, createAdmin, removePharmacist, removePatient, changeMyPassword, updateMedicine, addMedicine ,archiveMedicine, unArchiveMedicine } = require("./Routes/Adminstrator");

const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 7000;

app.use(cors({ credentials: true, origin: true }));
app.use(express.json()); 

const uri = process.env.MONGO_URI;



mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true, 
})
  .then(() => {
    console.log("Connected to MongoDB Atlas!");
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB Atlas:", error);
  });

app.get('/api', (req, res) => {
  res.json({ message: 'Welcome to the API!' });
});


app.use(cookieParser());

const pharmacistRoute = require('./Routes/PharmacistRoutes');
app.use('/api/pharmacist', pharmacistRoute);


app.post("/api/login", checkLogin);
app.get("/api/logout", logout);


app.post("/api/register-patient", registerPatient);


app.get("/api/adminstrator/Pharmacist", getPharmacist);
app.delete("/api/adminstrator/removePatient/:id", removePatient);
app.get("/api/adminstrator/Patient", getPatient);
app.post("/api/adminstrator/createAdmin", createAdmin);
app.delete("/api/adminstrator/removePharmacist/:id", removePharmacist);
app.delete("/api/adminstrator/removePatient/:id", removePatient);
app.get("/api/adminstrator/Medicine", getMedicine );
app.get("/api/Patient/Medicine", getPatientMedicine );




app.post("/api/add/medicine",addMedicine );
app.put("/api/edit/medicine/:id",updateMedicine );


app.get('/api/adminstrator/unapproved-pharmacists', getUnapprovedPharmacists);
app.put('/api/adminstrator/approve-pharmacist/:id', approvePharmacist);
app.put('/api/adminstrator/reject-pharmacist/:id', rejectPharmacist);

app.put("/api/adminstrator/changeMyPassword/:userid", changeMyPassword );


app.get("/api/patient/Cart/:id", getCart );
app.post("/api/patient/cart/add", createCart);
app.put("/api/patient/increment/cart/:id",  incrementCartAmount);
app.put("/api/patient/decrement/cart/:id", decrementCartAmount);
app.delete("/api/patient/remove/cart/:cartid", removeItemFromCart);

//app.get("/api/patient/order/:id", getOrdersByPatientId);
app.delete("/api/patient/order/remove/:id", removeOrder);
app.post("/api/patient/order/add", createOrder);
app.get("/api/patient/order/:id", getOrders);
app.get("/api/patient/order/current/:id", getCurrentOrders);
app.get("/api/patient/order/:id", getOrderbyId);
app.post("/api/patient/order/checkout/:id", checkoutOrder);
app.put("/api/patient/order/pay/cash/:id", payOrderWithCashOnDelivery);
app.put("/api/patient/order/pay/credit/:id", payOrderWithCreditCard);
app.put("/api/patient/order/pay/wallet/:id", payOrderWithWallet);


app.put("/api/adminstrator/medicine/archive/:id", archiveMedicine);
app.put("/api/adminstrator/medicine/unarchive/:id", unArchiveMedicine);
app.get("api/patient/medicine/alternatives/:id", getMedicineAlternatives);

app.get("/api/pharmacist/wallet/:id", viewPharmacistWallet);
app.put("/api/pharmacist/wallet/:id", updatePharmacistWallet);

app.get("/api/patient/currentadress/:id", getPatientCurrentAddress);


app.get("/api/pharmacist/sales", getSalesReport);
app.put("/api/pharmacist/sales/filter", filterSalesReport);

app.get("/api/patient/getWalletBalance/:id", getPatientWallet);


app.get("/api/patient/prescriptions/:id", getPrescriptions);
app.get("/api/patient/wallet/:id", getPatientWallet);
app.put("/api/patient/cart/addPrescriptionMedication/:id", addPrescriptionMedicineToCart);


app.get("/getAllDoctors", async(req, res) => {
  try{
    const doctors = await mongoose.connection.db.collection('doctors').find({}).toArray();
    res.status(200).json(doctors);
  }catch(error){
    res.status(500).json(error);
  }
});





const addressRoutes = require('./Routes/Address');
app.use('/api/address', addressRoutes);



const otpRoutes = require('./Routes/request-otp');
const resetRoutes = require('./Routes/reset-password'); 
app.use('/request-otp', otpRoutes);
app.use('/verify-otp', resetRoutes); 
app.use('/reset-password', resetRoutes); 

app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});

