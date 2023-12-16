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
} 

from '@mui/material';
import { AddCircleOutline,LocalHospital } from '@mui/icons-material';
import '../Table.css';

const image = require('./Background.png');

const OrderTable = () => {
  const {userid, patientid } = useParams();
  const patientDashboard = `/patient-dashboard/${userid}/${patientid}`;

  const [orders, setOrders] = useState([]);
  const [error, setError] = useState(null);
  
  useEffect(() => {

    const fetchOrders = async () => {
      try {
        const response = await axios.get(`http://localhost:7000/api/patient/order/current/${patientid}`, {
          withCredentials: true,
        });
        setOrders(response.data);
      } catch (err) {
        setError('Error fetching Orders data');
        console.error(err);
      }
    };

    fetchOrders();

  }, [patientid]);


  useEffect(() => {
    // Disable scrolling when the component mounts
    document.body.style.overflow = 'hidden';
  
    // Re-enable scrolling when the component is unmounted
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);



  const cancelOrder = async (id) => {
    try {
      await axios.put(`http://localhost:7000/api/patient/order/remove/${id}`, {
        withCredentials: true,
      });
      // Refresh cart after incrementing
      const response = await axios.get(`http://localhost:7000/api/patient/order/current/${patientid}`, {
        withCredentials: true,
      });
      setOrders(response.data);
    } catch (err) {
      setError('Error cancelling order');
      console.error(err);
    }
  };

  return (

<div
    
  >
    <AppBar style={{ backgroundColor: '#0066ff' }}>
      <Toolbar>
        <Button
          color="inherit"
          startIcon={<LocalHospital />}
          style={{ fontSize: '18px', marginRight: 900 }}
        >
        Current Orders
        </Button>

        <Button
          color= "inherit"
          style={{ marginLeft: 200 }}
          startIcon={<AddCircleOutline />}
          component={RouterLink}
          to={patientDashboard}
          onMouseOver={(e) => e.currentTarget.style.color = 'white'}
          onMouseOut={(e) => e.currentTarget.style.color = ''}
        >
          Back
        </Button>
      </Toolbar>
    </AppBar>

    {error && <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>{error}</p>}

    <table style={{ width: '70%', marginTop: '80px',marginLeft: '20px', borderRadius: '8px' }}>
        <thead>
          <tr>
            <th>Order Number</th>
            <th>Date</th>
            <th>Address</th>
            <th>Cart Items</th>
            <th>Status</th>
            <th>Cancel</th>
            {/* Add other relevant headers */}
          </tr>
        </thead>
        <tbody>
          {Array.isArray(orders) && orders.length > 0 ? (
            orders.map((order, index) => (
              <tr
                key={order._id}
                style={{
                  color: '#4d8aff',
                  borderBottom: '1px solid #ddd',
                  backgroundColor: index % 2 === 0 ? '#f7faff' : '#e6efff',
                }}
              >
                <td>{order.orderNumber}</td>
                <td>{order.date}</td>
                <td>{order.address}</td>
                <td>{order.cartItems}</td>
                <td>{order.status}</td>
                <td>
                  <a
                    href="#"
                    style={{ color: 'red' }}
                    onClick={(e) => {
                      e.preventDefault();
                      cancelOrder(order._id);
                    }}
                  >
                    Cancel
                  </a>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No orders available</td>
            </tr>
          )}
        </tbody>
          </table>

        <div>
          {/*extra content if needed*/}
        </div>
        </div>
    
  );



};

export default OrderTable;


