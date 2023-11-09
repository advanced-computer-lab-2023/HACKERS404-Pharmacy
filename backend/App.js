
const express = require('express');
const cors = require('cors');

const patientRoutes = require('./Routes/Patient');
const pharmacistRoutes = require('./Routes/Pharmacist');
const loginRoute = require('./Routes/login');

const { getMedicine,getPharmacist, getPatient, createAdmin, removePharmacist, removePatient } = require("./Routes/Adminstrator");
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 8000;

app.use(cors());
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



app.get("/api/adminstrator/Pharmacist", getPharmacist);
app.get("/api/adminstrator/Patient", getPatient);

app.post("/api/adminstrator/createAdmin", createAdmin);
app.delete("/api/adminstrator/removePharmacist/:id", removePharmacist);
app.delete("/api/adminstrator/removePatient/:id", removePatient);

app.get("/api/adminstrator/Medicine", getMedicine);


app.use('/', patientRoutes);
app.use('/', pharmacistRoutes);
app.use('/login', loginRoute);


const otpRoutes = require('./Routes/request-otp');
const resetRoutes = require('./Routes/reset-password'); 


app.use('/request-otp', otpRoutes);
app.use('/verify-otp', resetRoutes); 
app.use('/reset-password', resetRoutes); 

app.listen(port, () => {
  console.log('Server is listening on port ${port}');
});