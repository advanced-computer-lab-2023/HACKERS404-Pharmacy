import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link as RouterLink } from 'react-router-dom';

import PatientRegistration from './PatientRegistration';
import PharmacistRegistration from './PharmacistRegistration';
import Administrator from './Administrator';
import { Outlet, Navigate, useNavigate, } from 'react-router-dom';
import Cookies from 'js-cookie';

import axios from 'axios';



import { AppBar, Toolbar, Typography, Button, ListItemButton , Drawer, List, ListItem, ListItemText} from '@mui/material';
import { AddCircleOutline, LocalPharmacy, LocalHospital, Person } from '@mui/icons-material';

import MedicinesTable from './components/MedicinesTable';
import MedicineTableAdmin from './components/MedicineTableAdmin';
import MedicinesTableNormal from './components/MedcinesTableNormal';
import PharmacistDashboard from './components/PharmacistDashboard';
import PatientDashboard from './components/PatientDashboard';
import PharmacistTable from './components/Pharmacisttable';
import PatientTable from './components/PatientTable';
import AdminDashboard from './components/AdminDashboard';
import Login from './components/Login';
//import ViewAddress from './components/ViewAddress';
import SalesReport from './components/SalesReport';



import ResetPassword from './components/ResetPassword';
import Confirmation from './components/Confirmation';
import ForgotPassword from './components/ForgotPassword';

import AddAddress from './components/AddAddress'; 


import  ChangeMyPassword  from './components/ChnageMyPassword';
import Cart from './components/CartsTable';

import './Table.css';
import EditMedicine from './components/editMedicine';
import AddMedicine from './components/AddMedicine';
import OrderTable from './components/OrderTable';

import ChangeMyPasswordPharmacist from './components/ChangeMyPaswwordPharmacist';
import ChangeMypaswwordAdmin from './components/ChangeMypasswrodAdmin';
import ApprovePharmacits from './components/AproovePharmacists';
import ViewPharmacistsPatient from './components/ViewPharmacistsPatient';
import ChatRoom from './ChatRoom';
import ViewPatientsPharmacist from './components/ViewPatientsPharmacist';
import ViewDoctors from './components/ViewDoctors';


import OrderHistory from './components/orderHistory';
import TrackOrders from './components/OrderTable';
import CheckoutOrder from './components/CheckoutOrder';
import ChatWithDoctor from './components/ChatWithDoctor';



const image = require('./components/Background.jpg');

function App() {

  
  return ( 
  
    
    <Router>
      <div style={{
  position: 'absolute',
  top: '0px',
  bottom: '0px', // Change 'top' to 'bottom'
  left: 0,
  height: '100%',
  width: '100%',
  backgroundImage: `url(${image})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundColor: '#f8f8f8',
  zIndex: 1, // Add this line
}}>

    <AppBar style={{ backgroundColor: '#0066ff' }}>
        <Toolbar>
          <Routes>
            <Route path="/" element={
              <><Button color="inherit" startIcon={<LocalPharmacy />} style={{ flexGrow: 1, fontSize: '18px', marginRight: 860 }}>
                  Virtual Pharmacy
                </Button><Button color="inherit" startIcon={<LocalHospital />} component={RouterLink} to="/register-pharmacist"
                  onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                  onMouseOut={(e) => e.currentTarget.style.color = ''}>
                    Register Pharmacist
                  </Button><Button color="inherit" startIcon={<Person />} component={RouterLink} to="/register-patient"
                    onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                    onMouseOut={(e) => e.currentTarget.style.color = ''}>
                    Register Patient
                  </Button></>
            }/>
            <Route path="/register-patient" element={
                <><Button
                  color="inherit"
                  startIcon={<Person />}
                  style={{ fontSize: '18px', marginRight: 900 }}
                >
                  Register Patient
                </Button>
                <Button
                  color="inherit"
                  style={{ marginLeft: 260 }}
                  startIcon={<AddCircleOutline />}
                  component={RouterLink}
                  to={'/'}
                  onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                  onMouseOut={(e) => e.currentTarget.style.color = ''}
                >
                    Login
                  </Button></>
            }/>
            <Route path="/register-pharmacist" element={
                <><Button
                  color="inherit"
                  startIcon={<LocalHospital />}
                  style={{ fontSize: '18px', marginRight: 800 }}
                >
                  Register Pharmacist
                </Button>
                <Button
                  color="inherit"
                  style={{ marginLeft: 330 }}
                  startIcon={<AddCircleOutline />}
                  component={RouterLink}
                  to={'/'}
                  onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                  onMouseOut={(e) => e.currentTarget.style.color = ''}
                >
                    Login
                  </Button></>
            }/>
       

             

            
           
            

            </Routes>
           
        </Toolbar>
    </AppBar>

    <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register-patient" element={<PatientRegistration />} />
          <Route path="/register-pharmacist" element={<PharmacistRegistration />} />
          <Route path="/pharmacist-dashboard/:userid/:pharmacistid" element={sessionStorage.getItem('jwt') ? <PharmacistDashboard /> : <Navigate to="/" />} />
          <Route path="/pharmacist-dashboard/:userid/:pharmacistid/viewPatients" element={sessionStorage.getItem('jwt') ? <ViewPatientsPharmacist/> : <Navigate to="/" />} />
          <Route path="/pharmacist-dashboard/:userid/:pharmacistid/viewDoctors" element={sessionStorage.getItem('jwt') ? <ViewDoctors/> : <Navigate to="/" />} />
          <Route path="/pharmacist-dashboard/:userid/:pharmacistid/viewDoctors/chatWithDoctor/:doctorUserId/:doctorid" element={sessionStorage.getItem('jwt') ? <ChatWithDoctor/> : <Navigate to="/" />} />
          <Route path="/patient-dashboard/:userid/:patientid" element={sessionStorage.getItem('jwt')? <PatientDashboard /> : <Navigate to="/" />} />
          <Route path="/admin-dashboard/:userid" element={sessionStorage.getItem('jwt')?<AdminDashboard /> : <Navigate to="/" />} /> 
          <Route path="/patient-dashboard/:userid/:patientid/medicine" element={sessionStorage.getItem('jwt') ? <MedicinesTable /> : <Navigate to="/" />} />
          <Route path="/admin-dashboard/medicine" element={sessionStorage.getItem('jwt')? <MedicineTableAdmin />: <Navigate to="/" />} />
          <Route path="/pharmacist-dashboard/medicine" element={sessionStorage.getItem('jwt') ? <MedicinesTableNormal /> : <Navigate to="/" />}/>
          <Route path="/admin-dashboard/pharmacist"element={sessionStorage.getItem('jwt') ?  <PharmacistTable /> : <Navigate to="/" />}/>
          <Route path="/admin-dashboard/patient"element={sessionStorage.getItem('jwt') ? <PatientTable /> : <Navigate to="/" />}/>
          <Route path="/admin-dashboard/admin"element={sessionStorage.getItem('jwt') ? <Administrator /> : <Navigate to="/" />}/>
          <Route path="/admin-dashboard/:userid/chnageMyPassword"element={sessionStorage.getItem('jwt') ? <ChangeMypaswwordAdmin /> : <Navigate to="/" />}/>
          <Route path="/pharmacist-dashboard/:userid/:pharmacistid/chnageMyPassword"element={sessionStorage.getItem('jwt') ? <ChangeMyPasswordPharmacist /> : <Navigate to="/" />} />
          <Route path="/patient-dashboard/:userid/:patientid/chnageMyPassword"element={sessionStorage.getItem('jwt') ? <ChangeMyPassword /> : <Navigate to="/" />} />
          <Route path="/patient-dashboard/:userid/:patientid/cart"  element={sessionStorage.getItem('jwt') ? <Cart /> : <Navigate to="/" />} />
          <Route path="/patient-dashboard/medicine/edit/:medicineid" element={sessionStorage.getItem('jwt') ? <EditMedicine /> : <Navigate to="/" />} />
          <Route path="/patient-dashboard/medicine/add" element={sessionStorage.getItem('jwt') ? <AddMedicine /> : <Navigate to="/" />} />
          <Route path="/patient-dashboard/:userid/:patientid/order" element={sessionStorage.getItem('jwt') ? <OrderTable /> : <Navigate to="/" />} />
          <Route path="/patient-dashboard/:userid/:patientid/viewPharmacists" element={sessionStorage.getItem('jwt') ? <ViewPharmacistsPatient/> : <Navigate to="/" />} />
          <Route path="/patient-dashboard/:userid/:patientid/viewPharmacists/:pharmacistUserId/:pharmacistid" element={sessionStorage.getItem('jwt') ? <ChatRoom patientView={true}/> : <Navigate to="/" />} />
          <Route path="/pharmacist-dashboard/:userid/:pharmacistid/viewPatients/chatWithPatient/:patientUserId/:patientid" element={sessionStorage.getItem('jwt') ? <ChatRoom patientView={false}/> : <Navigate to="/" />} />
          <Route path="/ForgotPassword" element={<ForgotPassword />} />
          <Route path="/resetPassword" element={<ResetPassword />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/:userid/AddAddress" element={<AddAddress />} />
          <Route path="/admin-dashboard/:userid/approvepharmacist"element={sessionStorage.getItem('jwt') ? <ApprovePharmacits /> : <Navigate to="/" />}/>
          <Route path="/patient-dashboard/:userid/:patientid/orderHistory" element={sessionStorage.getItem('jwt') ? <OrderHistory /> : <Navigate to="/" />} />
          <Route path="/patient-dashboard/:userid/:patientid/OrderTable" element={sessionStorage.getItem('jwt') ? <TrackOrders /> : <Navigate to="/" />} />
          <Route path="/patient-dashboard/:userid/:patientid/CheckoutOrder" element={sessionStorage.getItem('jwt') ? <CheckoutOrder /> : <Navigate to="/" />} />
          <Route path="/pharmacist-dashboard/:userid/:pharmacistid/sales" element={sessionStorage.getItem('jwt') ? <SalesReport /> : <Navigate to="/" />} />
          
          

    </Routes>
    </div>

    



    </Router>
  );
}

export default App;
