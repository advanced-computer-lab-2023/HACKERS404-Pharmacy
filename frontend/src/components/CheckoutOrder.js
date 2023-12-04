import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {Link as RouterLink} from 'react-router-dom';
import { makeStyles } from '@material-ui/core/styles';
import { AddCircleOutline, LocalPharmacy } from '@mui/icons-material';


const CheckoutOrder = () => {
        const [Order, setCart] = useState([]);
        const [error, setError] = useState(null);
    
        useEffect(() => {
            const fetchOrder = async () => {
                try {
                    const response = await axios.get('http://localhost:7000/api/patient/Order', { withCredentials: true });
                    setCart(response.data);
                } catch (err) {
                    setError('Error fetching Cart data');
                    console.error(err);
                }
            };
    
            fetchOrder();
        }, []);

        return (
                <div>
                        <h1>Checkout Order</h1>
      {error && <p>{error}</p>}
    
      <table>
        <thead>
          <tr>
            <th>Order Number</th>
            <th>Date & Time</th>
            <th>Cart</th>
            <th>Total price</th>
            <th>Delivery Address</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {Order.map((Cart) => (
            <tr key={Order._id}>
              <td>{Order.orderNumber}</td>
              <td>{Order.dateTime}</td>
              <td>{Order.cart}</td>
              <td>{Order.totalPrice}</td>
              <td>{Order.deliveryAddress}</td>
              <td>{Order.status}</td>
              
            </tr>
          ))}
        </tbody>
      </table>


                </div>
        );
};


module.exports = CheckoutOrder;