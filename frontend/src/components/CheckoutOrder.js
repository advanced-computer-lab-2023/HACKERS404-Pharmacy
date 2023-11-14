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
                    const response = await axios.get('http://localhost:8000/api/patient/Order', { withCredentials: true });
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
            <th>Name</th>
            <th>Price</th>
            <th>Description</th>
            <th>Stock</th>
            <th>Sales</th>
            <th>Picture</th>
            <th>Use</th>
            <th>Amount</th>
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


                </div>
        );
};


module.exports = CheckoutOrder;