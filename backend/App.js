
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const multer = require('multer');
const path = require('path');


const {registerPatient, getCart, createOrder, removeItemFromCart, incrementCartAmount, decrementCartAmount, getDeliveryAddresses, getOrder,addDeliveryAddress} = require('./Routes/Patient');
const { getUnapprovedPharmacists, approvePharmacist, rejectPharmacist} = require('./Routes/Pharmacist');
const {checkLogin, logout} = require('./controllers/logincontroller');
const {requireAuth} = require('./MiddleWare/authinticationMiddleWare');
const { getMedicine,getPharmacist, getPatient, createAdmin, removePharmacist, removePatient, changeMyPassword , addMedicine, updateMedicine} = require("./Routes/Adminstrator");

const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 8000;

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




app.get("/api/adminstrator/Pharmacist",requireAuth, getPharmacist);
app.delete("/api/adminstrator/removePatient/:id",requireAuth, removePatient);
app.get("/api/adminstrator/Patient",requireAuth, getPatient);
app.post("/api/adminstrator/createAdmin",requireAuth, createAdmin);
app.post("/api/adminstrator/addMedicine",requireAuth, addMedicine);
app.put("/api/administrator/updateMedicine/:id", updateMedicine);
app.delete("/api/adminstrator/removePharmacist/:id",requireAuth, removePharmacist);
app.delete("/api/adminstrator/removePatient/:id",requireAuth, removePatient);
app.get("/api/adminstrator/Medicine",requireAuth, getMedicine );

app.get("/api/patient/Cart/:patientid",requireAuth, getCart );

app.get('/api/adminstrator/unapproved-pharmacists',requireAuth, getUnapprovedPharmacists);
app.put('/api/adminstrator/approve-pharmacist/:id',requireAuth, approvePharmacist);
app.put('/api/adminstrator/reject-pharmacist/:id',requireAuth, rejectPharmacist);

app.put("/api/adminstrator/changeMyPassword/:userid",requireAuth, changeMyPassword );

app.post("/api/patient/Order", requireAuth, createOrder);
app.put("/api/patient/increment/cart/:cartid",  incrementCartAmount);
app.put("/api/patient/decrement/cart/:cartid", decrementCartAmount);

app.delete("/api/patient/remove/cart/:cartid", requireAuth, removeItemFromCart);
app.get("/api/patient/Order", requireAuth, getOrder);

app.get("/api/patient",requireAuth, getDeliveryAddresses);
app.post("/api/patient",requireAuth, addDeliveryAddress);






const otpRoutes = require('./Routes/request-otp');
const resetRoutes = require('./Routes/reset-password'); 


app.use('/request-otp', otpRoutes);
app.use('/verify-otp', resetRoutes); 
app.use('/reset-password', resetRoutes); 

app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});