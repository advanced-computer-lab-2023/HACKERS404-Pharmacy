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


  const incrementCartAmount = async (id) => {
    const updatedCart = Cart.map((item) => {
      if (item._id === id) {
        const updatedItem = {
          ...item,
          amount: item.amount + 1,
        };
        axios.put(`http://localhost:8000/api/patient/Cart/${id}`, updatedItem, { withCredentials: true })
          .then(response => {
            console.log(response.data);
          })
          .catch(error => {
            console.error(error);
          });
        return updatedItem;
      }
      return item;
    });
    setCart(updatedCart);
  }


  const decrementCartAmount = async (id) => {
    const updatedCart = Cart.map((item) => {
      if (item._id === id) {
        const updatedItem = {
          ...item,
          amount: item.amount - 1,
        };
        axios.put(`http://localhost:8000/api/patient/Cart/${id}`, updatedItem, { withCredentials: true })
          .then(response => {
            console.log(response.data);
          })
          .catch(error => {
            console.error(error);
          });
        return updatedItem;
      }
      return item;
    });
    setCart(updatedCart);
  }

  const removeFromCart = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/patient/Cart/${id}`, { withCredentials: true });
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
              <td>
                <Button color="inherit" style={{ marginLeft: 10 }} onClick={incrementCartAmount}>
                +
               </Button>
              </td>

              <td>
                <Button color="inherit" style={{ marginLeft: 10 }} onClick={decrementCartAmount}>
                -
               </Button>
              </td>

              <td>
                <Button color="inherit" style={{ marginLeft: 10 }} onClick={removeFromCart} >
                Remove
               </Button>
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