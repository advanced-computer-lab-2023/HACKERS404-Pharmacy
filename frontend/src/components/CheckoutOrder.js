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

const CheckoutOrder = () => {

  const {userid, patientid } = useParams();
  const [cart, setCart] = useState([]);
  const [error, setError] = useState(null);
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [order, setOrder] = useState([]);
  const dummyId = '60f9b0b3f9b1f83f3c7c7b3a';


  const patientDashboard = `/patient-dashboard/${userid}/${patientid}`;
  const backToCart = `/patient-dashboard/${userid}/${patientid}/cart`;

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


 /* useEffect(() => {
    // Disable scrolling when the component mounts
    document.body.style.overflow = 'hidden';
  
    // Re-enable scrolling when the component is unmounted
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);*/


  const handleOrderCheckout = async (id) => {
    try {
      await axios.put(`http://localhost:7000/api/patient/checkoutOrder/${id}`, {
        withCredentials: true,
      });
      // Refresh cart after incrementing
      const response = await axios.get(`http://localhost:7000/api/patient/Cart/${patientid}`, {
        withCredentials: true,
      });
      setOrder(response.data);
    } catch (error) {
      console.error(error);
    }
  };



  const payOrderWithCashOnDelivery = async (id) => {
    try {
      await axios.put(`http://localhost:7000/api/patient/payOrderWithCashOnDelivery/${id}`, {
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

  const payOrderWithWallet = async (id) => {
    try {
      await axios.put(`http://localhost:7000/api/patient/payOrderWithWallet/${id}`, {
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

  const payOrderWithCreditCard = async (id) => {
    try {
      await axios.put(`http://localhost:7000/api/patient/payOrderWithCreditCard/${id}`, {
        withCredentials: true,
      });

      window.location = response.data.url;
      
      // Refresh cart after incrementing
      const response = await axios.get(`http://localhost:7000/api/patient/Cart/${patientid}`, {
        withCredentials: true,
      });
      setCart(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleRadioChange = (event) => {
    setSelectedMethod(event.target.value); // Update selected value on radio button click
  };
  
  const handleConfirmPayment = () => {
    if (!selectedMethod) {
      // Alert user to choose a payment method
      alert("Please select a payment method to proceed.");
      return;
    }

    handleOrderCheckout();
  
    switch (selectedMethod) {
      case "cash":
        payOrderWithCashOnDelivery(dummyId);
        break;
      case "wallet":
        payOrderWithWallet(dummyId);
        break;
      case "card":
        payOrderWithCreditCard(dummyId);
        break;
      default:
        // Handle unexpected value (optional)
        console.warn("Unknown payment method selected.");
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
            <th>Picture</th>
            <th>Use</th>
            <th>Amount</th>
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
              <td>
                <img src={image} alt={`Picture of ${cartItem.name}`} width="100" height="100" />
              </td>
              <td>{cartItem.use}</td>
              <td>{cartItem.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div>
      <h2>Select Payment method: </h2>
      <br></br>
      <ul>
      <li>
        <input
          type="radio"
          name="payment"
          value="cash"
          onChange={handleRadioChange}
        />
        Pay with Cash on Delivery
      </li>
      <li>
        <input
          type="radio"
          name="payment"
          value="wallet"
          onChange={handleRadioChange}
        />
        Pay with Wallet
      </li>
      <li>
        <input
          type="radio"
          name="payment"
          value="card"
          onChange={handleRadioChange}
        />
        Pay with Credit Card
      </li>
    </ul>
    <Button onClick={handleConfirmPayment}>Confirm Payment</Button>
      </div>
    </div>
  );

};

export default CheckoutOrder;