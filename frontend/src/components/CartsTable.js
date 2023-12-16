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
import { AddCircleOutline, Person, LocalHospital,ShoppingCartCheckout,ManageAccounts ,AddShoppingCart } from '@mui/icons-material';
import '../Table.css';


const image = require('./Background.png');

const Cartstable = () => {
  const {userid, patientid } = useParams();
  const [cart, setCart] = useState([]);
  const [error, setError] = useState(null);

  const patientDashboard = `/patient-dashboard/${userid}/${patientid}`;
  const checkoutOrder = `/patient-dashboard/${userid}/${patientid}/CheckoutOrder`;

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await axios.get(`http://localhost:7000/api/patient/Cart/${patientid}`, {
          withCredentials: true,
        });
        setCart(response.data);
      } catch (err) {
        setError('Error fetching Cart data');
        console.error(err);
      }
    };

    fetchCart();
  }, [patientid]);

  useEffect(() => {
    // Disable scrolling when the component mounts
    document.body.style.overflow = 'hidden';
  
    // Re-enable scrolling when the component is unmounted
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  const incrementCartAmount = async (id) => {
    try {
      await axios.put(`http://localhost:7000/api/patient/increment/cart/${id}`, {
        withCredentials: true,
      });
      // Refresh cart after incrementing
      const response = await axios.get(`http://localhost:7000/api/patient/Cart/${patientid}`, {
        withCredentials: true,
      });
      setCart(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const decrementCartAmount = async (id) => {
    try {
      await axios.put(`http://localhost:7000/api/patient/decrement/cart/${id}`, {
        withCredentials: true,
      });
      // Refresh cart after decrementing
      const response = await axios.get(`http://localhost:7000/api/patient/Cart/${patientid}`, {
        withCredentials: true,
      });
      setCart(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const removeFromCart = async (id) => {
    try {
      await axios.delete(`http://localhost:7000/api/patient/remove/cart/${id}`, {
        withCredentials: true,
      });
      // Refresh cart after removing
      const response = await axios.get(`http://localhost:7000/api/patient/Cart/${patientid}`, {
        withCredentials: true,
      });
      setCart(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
    style={{
      position: 'absolute',
      top: '64px',
      left: 0,
      height: '100%',
      width: '100%',
      backgroundImage: `url(${image})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundColor: '#f8f8f8',
    }}
  >
    <AppBar style={{ backgroundColor: '#0066ff' }}>
      <Toolbar>
        <Button
          color="inherit"
          startIcon={<LocalHospital />}
          style={{ fontSize: '18px', marginRight: 900 }}
        >
        Cart Information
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


      <table style={{ width: '70%', marginTop: '20px',marginLeft: '20px', borderRadius: '8px' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Description</th>
            <th>Stock</th>
            <th>Sales</th>
            <th>Picture</th>
            <th>Use</th>
            <th>Amount</th>
            <th>Increment</th>
            <th>Decrement</th>
            <th>Remove</th>
            {/* Add other relevant headers */}
          </tr>
        </thead>
        <tbody>
          {cart.map((cartItem, index) => (
            <tr key={cartItem._id} style={{ color:'#4d8aff' ,borderBottom: '1px solid #ddd', backgroundColor: index % 2 === 0 ? '#f7faff' : '#e6efff' }}>
              <td>{cartItem.name}</td>
              <td>{cartItem.price}</td>
              <td>{cartItem.description}</td>
              <td>{cartItem.stock}</td>
              <td>{cartItem.sales}</td>
              <td>
                <img src={image} alt={`Picture of ${cartItem.name}`} width="100" height="100" />
              </td>
              <td>{cartItem.use}</td>
              <td>{cartItem.amount}</td>
              <td>
                <a href="#"  style={{ backgroundColor: '#f44336', color: 'white', borderRadius: '4px', cursor: 'pointer', padding: '10px 20px' }} onClick={(e) => { e.preventDefault(); incrementCartAmount(cartItem._id); }}>
                  +
                </a>
              </td>
              <td>
                <a href="#"  style={{ backgroundColor: '#f44336', color: 'white',borderRadius: '4px', cursor: 'pointer', padding: '10px 20px' }} onClick={(e) => { e.preventDefault(); decrementCartAmount(cartItem._id); }}>
                  -
                </a>
              </td>
              <td>
                <a href="#"   style={{ color: 'red' }} onClick={(e) => { e.preventDefault(); removeFromCart(cartItem._id); }}>
                  Remove
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div>
        <Button
          color= "inherit"
          style={{ marginLeft: 1000 }}
          startIcon={<AddShoppingCart />}
          component={RouterLink}
          to={checkoutOrder}
          onMouseOver={(e) => e.currentTarget.style.color = 'white'}
          onMouseOut={(e) => e.currentTarget.style.color = ''}
        >
          Checkout Order
        </Button>
      </div>
    </div>
  );
};

export default Cartstable;
