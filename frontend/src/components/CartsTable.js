import React, { useEffect, useState } from 'react';
import axios from 'axios';
import image from './Medicine.jpg';
import { AppBar, Typography, Button, Toolbar, Container } from '@mui/material';
import { AddCircleOutline, LocalPharmacy } from '@mui/icons-material';
import {Link as RouterLink, useParams} from 'react-router-dom';



const Cartstable = () => {
  const {patientid} = useParams();
  const [Cart, setCart] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/api/patient/Cart/${patientid}`, { withCredentials: true });
        setCart(response.data);
      } catch (err) {
        setError('Error fetching Cart data');
        console.error(err);
      }
    };

    fetchCart();
  }, []);

  const incrementCartAmount = async (id) => {
    try {
      console.log(id);
      await axios.put(`http://localhost:8000/api/patient/increment/cart/${id}`, {
        withCredentials: true,
      });
    } catch (error) {
      console.error(error);
    }
  };
  
  const decrementCartAmount = async (id) => {
    try {
      await axios.put(`http://localhost:8000/api/patient/decrement/cart/${id}`, {
        withCredentials: true,
      });
    } catch (err) {
      console.error(err);
    }
  };
  
    
  

  const removeFromCart = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/patient/remove/cart/${id}`, { withCredentials: true });
      setCart(Cart.filter(item => item._id !== id));
    } catch (err) {
      console.error(err);
    }
  }

  const getDeliveryaddresses = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/patient/deliveryaddresses', { withCredentials: true });
      return response.data;
    } catch (err) {
      console.error(err);
    }
  }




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
            <th>Remove</th>4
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
                <img src={image} alt={`Picture of ${Cart.name}`} width="100" height="100" />
              </td>
              <td>{Cart.use}</td>
              <td>{Cart.amount}</td>
              <td>
               
               <a href="#" onClick={(e) => { e.preventDefault(); incrementCartAmount(Cart._id)}}>+</a>
              </td>

              <td>
               
               <a href="#" onClick={(e) => { e.preventDefault(); decrementCartAmount(Cart._id)}}>-</a>

              </td>

              <td>
                
               <a href="#" onClick={(e) => { e.preventDefault(); removeFromCart(Cart._id)}}>Remove</a>

              </td>


              
            </tr>
          ))}
        </tbody>
      </table>

      <div> 


        
      </div>
    </div>

    
  );
};

export default Cartstable;