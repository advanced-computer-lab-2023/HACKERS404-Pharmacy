import React, { useEffect, useState } from 'react';
import axios from 'axios';
import image from './Medicine.jpg';
import { AppBar, Typography, Button, Toolbar, Container } from '@mui/material';
import { AddCircleOutline, LocalPharmacy } from '@mui/icons-material';
import {Link as RouterLink} from 'react-router-dom';


const Cartstable = () => {
  const [Cart, setCart] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/patient/Cart', { withCredentials: true });
        setCart(response.data);
      } catch (err) {
        setError('Error fetching Cart data');
        console.error(err);
      }
    };

    fetchCart();
  }, []);

  return (
    <div>
      <h1>Carts Information</h1>
      {error && <p>{error}</p>}
    
      <table>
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
            {/* Add other relevant headers */}
          </tr>
        </thead>
        <tbody>
          {Cart.map((Cart) => (
            <tr key={Cart._id}>
              <td>{Cart.name}</td>
              <td>{Cart.price}</td>
              <td>{Cart.description}</td>
              <td>{Cart.stock}</td>
              <td>{Cart.sales}</td>
              <td>
                <img src = {image} alt="Picture of paracetamol 500mg tablet" width="100" height="100" />
              </td>
              <td>{Cart.use}</td>
              <td>{Cart.amount}</td>

              
            </tr>
          ))}
        </tbody>
      </table>
      <Button color="inherit" style={{ marginLeft: 10 }} startIcon={<AddCircleOutline />} component={RouterLink} to="/checkout">
        Checkout Order
      </Button>
    </div>
  );
};

export default Cartstable;