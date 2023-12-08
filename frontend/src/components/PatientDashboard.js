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
import { AddCircleOutline, Person, Medication,ShoppingCartCheckout,ManageAccounts ,AddShoppingCart } from '@mui/icons-material';

import './Button.css';

const image = require('./Background.png');

const PatientDashboard = () => {
  const { userid, patientid } = useParams();
  const {patientID} = useParams();
  const Medicine = `/patient-dashboard/${userid}/${patientid}/medicine`;
  const Cart = `/patient-dashboard/${userid}/${patientid}/cart`;
  const OrderTable = `/patient-dashboard/${userid}/${patientid}/order`;
  const ChangeMyPassword = `/patient-dashboard/${userid}/${patientid}/chnageMyPassword`;
  const ViewAddress = `/patient-dashboard/${userid}/viewAddress`;
  const [balance, setBalance] = useState(0);

  const navigate = useNavigate();

  const Login = `/`;


     // Add this to the top of your Login component
    useEffect(() => {
      axios.get(`http://localhost:8000/patient/getWalletBalance/${patientID}`)
          .then((res) => {
              setBalance(res.data);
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
    <div
      
    >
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
          <a href={OrderTable} className="dashboard-button">
          <ShoppingCartCheckout className="dashboard-button-icon" />
            <span className="dashboard-button-label">View Order</span>
          </a>
          <a href={ChangeMyPassword} className="dashboard-button">
          <ManageAccounts className="dashboard-button-icon" />
            <span className="dashboard-button-label">ChangeMyPassword</span>
          </a>
          <a href={ChangeMyPassword} className="dashboard-button">
          <ManageAccounts className="dashboard-button-icon" />
            <span className="dashboard-button-label">Change Address</span>
          </a>
          <a href={ChangeMyPassword} className="dashboard-button">
          <ManageAccounts className="dashboard-button-icon" />
            <span className="dashboard-button-label">Order History</span>
          </a>
          <a href={ChangeMyPassword} className="dashboard-button">
          <ManageAccounts className="dashboard-button-icon" />
            <span className="dashboard-button-label">Track My Orders</span>
          </a>
          <a href={ChangeMyPassword} className="dashboard-button">
          <ManageAccounts className="dashboard-button-icon" />
            <span className="dashboard-button-label">Check Wallet</span>
          </a>
          <a href={ViewAddress} className="dashboard-button">
          <ManageAccounts className="dashboard-button-icon" />
            <span className="dashboard-button-label">Current Address</span>
          </a>
          <label>Wallet Balance: {balance} EGP</label>
        
        </div>
      </div>
      </Container>
    </div>
  );
};

export default PatientDashboard;
