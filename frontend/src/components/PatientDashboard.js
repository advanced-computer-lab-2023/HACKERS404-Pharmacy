import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import {
  AppBar,
  Typography,
  Button,
  Toolbar,
  Container,
  Grid
} from '@mui/material';
import { AddCircleOutline, Person, Medication,ShoppingCartCheckout,ManageAccounts ,AddShoppingCart , Chat } from '@mui/icons-material';

import './Button.css';

const image = require('./Background.png');

const PatientDashboard = () => {
  const { userid, patientid } = useParams();
  const Medicine = `/patient-dashboard/${userid}/${patientid}/medicine`;
  const Cart = `/patient-dashboard/${userid}/${patientid}/cart`;
  //const OrderTable = `/patient-dashboard/${userid}/${patientid}/order`;
  const ChangeMyPassword = `/patient-dashboard/${userid}/${patientid}/chnageMyPassword`;
  //const ViewAddress = `/patient-dashboard/${userid}/viewAddress`;
  const orderhistory = `/patient-dashboard/${userid}/${patientid}/orderHistory`;
  const trackOrders = `/patient-dashboard/${userid}/${patientid}/OrderTable`;
  const viewPharmacists = `/patient-dashboard/${userid}/${patientid}/viewPharmacists`;
  const addAddress = `/patient-dashboard/${userid}/${patientid}/AddAddress`;
  const [balance, setBalance] = useState(0);
  const [Address, setAdress] = useState(null);


  const navigate = useNavigate();

  const Login = `/`;


     // Add this to the top of your Login component
    useEffect(() => {
      axios.get(`http://localhost:7000/api/patient/getWalletBalance/${patientid}`)
          .then((res) => {
              setBalance(res.data.Wallet);
          })
          .catch((error) => {
              console.error(error);
          });

          axios.get(`http://localhost:7000/api/patient/currentadress/${patientid}`)
          .then((res) => {
              setAdress(res.data.Adress);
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

    sessionStorage.removeItem('jwt');
    navigate('/');
  };

  return (
    <div >
      <AppBar style={{ backgroundColor: '#0066ff' }}>
        <Toolbar>
          <Button
            color="inherit"
            startIcon={<Person />}
            style={{ fontSize: '18px', marginRight: 1000 }}
          >
            Patient Dashboard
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
          <a href={Cart} className="dashboard-button">
          <AddShoppingCart className="dashboard-button-icon" />
            <span className="dashboard-button-label">View Cart</span>
          </a>
          <a href={orderhistory} className="dashboard-button">
          <ShoppingCartCheckout className="dashboard-button-icon" />
            <span className="dashboard-button-label">Past Orders</span>
          </a>
          <a href={ChangeMyPassword} className="dashboard-button">
          <ManageAccounts className="dashboard-button-icon" />
            <span className="dashboard-button-label">Change Password</span>
          </a>
          <a href={addAddress} className="dashboard-button">
          <ManageAccounts className="dashboard-button-icon" />
            <span className="dashboard-button-label">Change Address</span>
          </a>
          <a href={trackOrders} className="dashboard-button">
          <ManageAccounts className="dashboard-button-icon" />
            <span className="dashboard-button-label">Track My Order(s)</span>
          </a>
          <a href={viewPharmacists} className="dashboard-button">
          <Chat className="dashboard-button-icon" />
            <span className="dashboard-button-label">Chat with Pharmacists</span>
          </a>
          <label>Wallet Balance:<br></br> {balance} EGP</label>
          <label>Current Address: <br></br>{Address} </label>
        </div>
      </div>
      </Container>
    </div>
  );
};

export default PatientDashboard;
