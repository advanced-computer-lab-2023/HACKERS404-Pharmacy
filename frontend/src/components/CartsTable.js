import React, { useEffect, useState } from 'react';
import axios from 'axios';
import image from './Medicine.jpg';
import { AppBar, Typography, Button, Toolbar, Container } from '@mui/material';
import { AddCircleOutline, LocalPharmacy } from '@mui/icons-material';
import { Link as RouterLink, useParams } from 'react-router-dom';

const Cartstable = () => {
  const { patientid } = useParams();
  const [cart, setCart] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/api/patient/Cart/${patientid}`, {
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

  const incrementCartAmount = async (id) => {
    try {
      await axios.post(`http://localhost:8000/api/patient/increment/cart/${id}`, {
        withCredentials: true,
      });
      // Refresh cart after incrementing
      const response = await axios.get(`http://localhost:8000/api/patient/Cart/${patientid}`, {
        withCredentials: true,
      });
      setCart(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const decrementCartAmount = async (id) => {
    try {
      await axios.post(`http://localhost:8000/api/patient/decrement/cart/${id}`, {
        withCredentials: true,
      });
      // Refresh cart after decrementing
      const response = await axios.get(`http://localhost:8000/api/patient/Cart/${patientid}`, {
        withCredentials: true,
      });
      setCart(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const removeFromCart = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/patient/remove/cart/${id}`, {
        withCredentials: true,
      });
      // Refresh cart after removing
      const response = await axios.get(`http://localhost:8000/api/patient/Cart/${patientid}`, {
        withCredentials: true,
      });
      setCart(response.data);
    } catch (err) {
      console.error(err);
    }
  };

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
            <th>Increment</th>
            <th>Decrement</th>
            <th>Remove</th>
            {/* Add other relevant headers */}
          </tr>
        </thead>
        <tbody>
          {cart.map((cartItem) => (
            <tr key={cartItem._id}>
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
                <a href="#" onClick={(e) => { e.preventDefault(); incrementCartAmount(cartItem._id); }}>
                  +
                </a>
              </td>
              <td>
                <a href="#" onClick={(e) => { e.preventDefault(); decrementCartAmount(cartItem._id); }}>
                  -
                </a>
              </td>
              <td>
                <a href="#" onClick={(e) => { e.preventDefault(); removeFromCart(cartItem._id); }}>
                  Remove
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div>
        {/* Additional content if needed */}
      </div>
    </div>
  );
};

export default Cartstable;
