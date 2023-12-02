import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link as RouterLink } from 'react-router-dom';

import PatientRegistration from './PatientRegistration';
import PharmacistRegistration from './PharmacistRegistration';
import Administrator from './Administrator';
import { Outlet, Navigate } from 'react-router-dom';
import Cookies from 'js-cookie';



import { AppBar, Toolbar, Typography, Button, Container } from '@mui/material';
import { AddCircleOutline, LocalPharmacy } from '@mui/icons-material';

import MedicinesTable from './components/MedicinesTable';
import MedicineTableAdmin from './components/MedicineTableAdmin';
import MedicinesTableNormal from './components/MedcinesTableNormal';
import PharmacistDashboard from './components/PharmacistDashboard';
import PatientDashboard from './components/PatientDashboard';
import PharmacistTable from './components/Pharmacisttable';
import PatientTable from './components/PatientTable';
import AdminDashboard from './components/AdminDashboard';
import Login from './components/Login';
import ViewAddress from './components/ViewAddress';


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




function App() {
  return (
    
    <Router>
      
      <Container style={{ marginTop: '2em', backgroundColor: '#f8f8f8', padding: '2em', borderRadius: '8px' }}>

        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register-patient" element={<PatientRegistration />} />
          <Route path="/register-pharmacist" element={<PharmacistRegistration />} />
          <Route path="/pharmacist-dashboard/:userid" element={sessionStorage.getItem('jwt') ? <PharmacistDashboard /> : <Navigate to="/" />} />
          <Route path="/patient-dashboard/:userid/:patientid" element={sessionStorage.getItem('jwt')? <PatientDashboard /> : <Navigate to="/" />} />
          <Route path="/admin-dashboard/:userid" element={sessionStorage.getItem('jwt')?<AdminDashboard /> : <Navigate to="/" />} />
          <Route path="/patient-dashboard/:userid/:patientid/medicine" element={sessionStorage.getItem('jwt') ? <MedicinesTable /> : <Navigate to="/" />} />
          <Route path="/admin-dashboard/medicine" element={sessionStorage.getItem('jwt')? <MedicineTableAdmin />: <Navigate to="/" />} />
          <Route path="/pharmacist-dashboard/medicine" element={sessionStorage.getItem('jwt') ? <MedicinesTableNormal /> : <Navigate to="/" />}/>
          <Route path="/admin-dashboard/pharmacist"element={sessionStorage.getItem('jwt') ?  <PharmacistTable /> : <Navigate to="/" />}/>
          <Route path="/admin-dashboard/patient"element={sessionStorage.getItem('jwt') ? <PatientTable /> : <Navigate to="/" />}/>
          <Route path="/admin-dashboard/admin"element={sessionStorage.getItem('jwt') ? <Administrator /> : <Navigate to="/" />}/>
          <Route path="/admin-dashboard/:userid/chnageMyPassword"element={sessionStorage.getItem('jwt') ? <ChangeMyPassword /> : <Navigate to="/" />}/>
          <Route path="/pharmacist-dashboard/:userid/chnageMyPassword"element={sessionStorage.getItem('jwt') ? <ChangeMyPassword /> : <Navigate to="/" />} />
          <Route path="/patient-dashboard/:userid/:patientid/chnageMyPassword"element={sessionStorage.getItem('jwt') ? <ChangeMyPassword /> : <Navigate to="/" />} />
          <Route path="/patient-dashboard/:userid/:patientid/cart"  element={sessionStorage.getItem('jwt') ? <Cart /> : <Navigate to="/" />} />
          <Route path="/patient-dashboard/medicine/edit/:medicineid" element={sessionStorage.getItem('jwt') ? <EditMedicine /> : <Navigate to="/" />} />
          <Route path="/patient-dashboard/medicine/add" element={sessionStorage.getItem('jwt') ? <AddMedicine /> : <Navigate to="/" />} />
          <Route path="/patient-dashboard/:userid/:patientid/order" element={sessionStorage.getItem('jwt') ? <OrderTable /> : <Navigate to="/" />} />
          <Route path="/ForgotPassword" element={<ForgotPassword />} />
          <Route path="/resetPassword" element={<ResetPassword />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/:userid/AddAddress" element={<AddAddress />} />
          <Route path="/patient-dashboard/:userid/ViewAddress" element={sessionStorage.getItem('jwt') ? <ViewAddress /> : <Navigate to="/" />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
