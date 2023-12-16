import { AppBar, Typography, Button, Toolbar, Container } from '@mui/material';
import { AddCircleOutline, Accessibility, Person, Medication, ManageAccounts , Chat} from '@mui/icons-material';
import {Link as RouterLink, useParams} from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import React, { useState, useEffect } from 'react';




function PharmacistDashboard() {
    const {userid, pharmacistid} = useParams();
    const navigate = useNavigate(); 

    const Medicine = `/pharmacist-dashboard/medicine`;
    const ChangeMyPassword = `/pharmacist-dashboard/${userid}/${pharmacistid}/chnageMyPassword`;
    const [balance, setBalance] = useState(0);

    const Login = `/`;


    useEffect(() => {
        axios.get(`http://localhost:7000/api/pharmacist/wallet/${pharmacistid}`)
            .then((res) => {
                setBalance(res.data.walletBalance);
            })
            .catch((error) => {
                console.error(error);
            });
      // Disable scrolling when the component mounts
      document.body.style.overflow = 'hidden';
    
      // Re-enable scrolling when the component is unmounted
      return () => {
        document.body.style.overflow = 'auto';
      };
        }, []);

    const handleLogout = async (event) => {
        event.preventDefault(); 

        await axios.get('http://localhost:7000/api/logout');
        
        // Clear the token from sessionStorage
        sessionStorage.removeItem('jwt');
        navigate('/');

    }
    
    return (
        <div>
            

            <AppBar style={{ backgroundColor: '#0066ff' }}>
        <Toolbar>
            <Button
            color="inherit"
            startIcon={<Person />}
            style={{ fontSize: '18px', marginRight: 900 }}
            >
            Pharmacist Dashboard 
            </Button>

            <Button
            color= "inherit"
            style={{ marginLeft: 190 }}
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
        
            <a href={ChangeMyPassword} className="dashboard-button">
            <ManageAccounts className="dashboard-button-icon" />
            <span className="dashboard-button-label">Change password</span>
            </a>

            <a href={`/pharmacist-dashboard/${userid}/${pharmacistid}/viewPatients`} className="dashboard-button">
            <Chat className="dashboard-button-icon" />
            <span className="dashboard-button-label">Chat with Patients</span>
            </a>

            <a href={`/pharmacist-dashboard/${userid}/${pharmacistid}/viewDoctors`} className="dashboard-button">
            <Chat className="dashboard-button-icon" />
            <span className="dashboard-button-label">Chat with Doctors</span>
            </a>

            <a href={`/pharmacist-dashboard/${userid}/${pharmacistid}/SalesReport`} className="dashboard-button">
            <Chat className="dashboard-button-icon" />
            <span className="dashboard-button-label">Sales Report</span>
            </a>


            <br>
            </br>
            <label>Wallet Balance: {balance ? balance : "0"} EGP</label>
        
        </div>
        </div>
        </Container>
        </div>
    );
}

export default PharmacistDashboard;
