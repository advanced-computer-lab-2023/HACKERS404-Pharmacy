import React, { useState, useEffect } from 'react';
import { AppBar, Typography, Button, Toolbar, Container, Paper, TableContainer, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';
import { AddCircleOutline, AdminPanelSettings, Person, PersonSearch, Medication,AddTask ,ManageAccounts } from '@mui/icons-material';
import axios from 'axios';
import {Link as RouterLink, useParams} from 'react-router-dom';
import { useNavigate } from 'react-router-dom';




function AdmenDashboard() {
    const {userid} = useParams();
    const Medicine = `/admin-dashboard/medicine`;
    const Admin = `/admin-dashboard/admin`;
    const Patient = `/admin-dashboard/patient`;
    const Pharmacist = `/admin-dashboard/pharmacist`;
    const ChangeMyPassword = `/admin-dashboard/${userid}/chnageMyPassword`;
    const AproovePharmacits = `/admin-dashboard/${userid}/approvepharmacist`;
    const navigate = useNavigate(); 



    const Login = `/`;
   

    const handleLogout = async (event) => {
        event.preventDefault(); 

        await axios.get('http://localhost:7000/api/logout');
        
        // Clear the token from sessionStorage
        sessionStorage.removeItem('jwt');
        navigate('/');

    }

    

    return (
        <div>
            <AppBar>
                <Toolbar>
                    <Button onClick={handleLogout} variant="h1" style={{ flexGrow: 1, marginRight: 830 }} component={RouterLink} to={Login}>
                        Logout
                    </Button>
                    <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to={Medicine}>
                        view Medicine
                    </Button>
                    <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to={Admin}>
                        Admin
                    </Button>
                    <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to={Pharmacist}>
                        view Pharmacist
                    </Button>
                    <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to={Patient}>
                        view Patient
                    </Button>
                    <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to={ChangeMyPassword}>
                        Change Password
                    </Button>
                    
                  
                    
                </Toolbar>
            </AppBar>
     
        

<AppBar style={{ backgroundColor: '#0066ff' }}>
  <Toolbar>
    <Button
      color="inherit"
      startIcon={<Person />}
      style={{ fontSize: '18px', marginRight: 1000 }}
    >
      Admin Dashboard
    </Button>

    <Button
      color= "inherit"
      style={{ marginLeft: 130 }}
      startIcon={<AddCircleOutline />}
      onClick={handleLogout}
      component={RouterLink}
      to={Login}
      onMouseOver={(e) => e.currentTarget.style.color = 'white'}
      onMouseOut={(e) => e.currentTarget.style.color = ''}
    >
      Logout
    </Button>
  </Toolbar>
</AppBar>
<Container
  maxWidth="sm"
  style={{
    margin: '150px auto',

    backgroundColor: '#f8f8f8',
    padding: '0em',
    borderRadius: '15px',
    boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)',
  }}
>
  <div className="container">
  <div className="dashboard-buttons">
    {/* Dashboard buttons */}
    <a href={Medicine} className="dashboard-button">
      <Medication className="dashboard-button-icon" />
      <span className="dashboard-button-label">View Medicine</span>
    </a>
    <a href={Admin} className="dashboard-button">
    <AdminPanelSettings className="dashboard-button-icon" />
      <span className="dashboard-button-label">Administrator</span>
    </a>
    <a href={Pharmacist} className="dashboard-button">
    <PersonSearch className="dashboard-button-icon" />
      <span className="dashboard-button-label">View Pharmacist</span>
    </a>
    <a href={ChangeMyPassword} className="dashboard-button">
    <ManageAccounts className="dashboard-button-icon" />
      <span className="dashboard-button-label">Change your password</span>
    </a>
    <a href={Patient} className="dashboard-button">
    <PersonSearch className="dashboard-button-icon" />
      <span className="dashboard-button-label">View Patient</span>
    </a>
    <a href={AproovePharmacits} className="dashboard-button">
    <AddTask className="dashboard-button-icon" />
      <span className="dashboard-button-label">Aproove Pharmacits</span>
    </a>
    
  
  </div>
</div>
</Container>
</div>
    );
}

export default AdmenDashboard;
