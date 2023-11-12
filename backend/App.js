
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');


const {registerPatient, getCart} = require('./Routes/Patient');
const {registerPharmacist, getUnapprovedPharmacists, approvePharmacist, rejectPharmacist} = require('./Routes/Pharmacist');
const {checkLogin, logout} = require('./controllers/logincontroller');
const {requireAuth} = require('./MiddleWare/authinticationMiddleWare');
const { getMedicine,getPharmacist, getPatient, createAdmin, removePharmacist, removePatient, changeMyPassword } = require("./Routes/Adminstrator");

const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 8000;

app.use(cors({ credentials: true, origin: true }));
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


app.use(cookieParser());

app.post("/api/login", checkLogin);
app.get("/api/logout", logout);


app.post("/api/register-patient", registerPatient);
app.post("/api/register-pharmacist", registerPharmacist);




app.get("/api/adminstrator/Pharmacist",requireAuth, getPharmacist);
app.delete("/api/adminstrator/removePatient/:id",requireAuth, removePatient);
app.get("/api/adminstrator/Patient",requireAuth, getPatient);
app.post("/api/adminstrator/createAdmin",requireAuth, createAdmin);
app.delete("/api/adminstrator/removePharmacist/:id",requireAuth, removePharmacist);
app.delete("/api/adminstrator/removePatient/:id",requireAuth, removePatient);
app.get("/api/adminstrator/Medicine",requireAuth, getMedicine );

app.get("/api/patient/Cart",requireAuth, getCart );

app.get('/api/adminstrator/unapproved-pharmacists',requireAuth, getUnapprovedPharmacists);
app.put('/api/adminstrator/approve-pharmacist/:id',requireAuth, approvePharmacist);
app.put('/api/adminstrator/reject-pharmacist/:id',requireAuth, rejectPharmacist);

app.put("/api/adminstrator/changeMyPassword/:userid",requireAuth, changeMyPassword );








app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});