
const express = require('express');
const cors = require('cors');
const Pharmacist = require("./Models/Pharmacist");
const Patient = require("./Models/Patient");
const {getPharmacist,getPatient} = require("./Routes/Adminstrator");
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 8000;

app.use(cors());
app.use(express.json()); 

const uri = "mongodb+srv://admin:ACLACL@cluster0.zao4a9b.mongodb.net/Pharmacy?retryWrites=true&w=majority";
;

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

app.listen(port, () => {
  console.log('Server is listening on port ${port}');
});