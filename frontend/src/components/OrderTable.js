import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link as RouterLink, useParams } from 'react-router-dom';

const OrderTable = () => {
  const { patientid } = useParams();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get(`http://localhost:7000/api/patient/order/${patientid}`, { withCredentials: true });
        setOrders(response.data);
      } catch (err) {
        setError('Error fetching orders data');
        console.error(err);
      }
    };

    fetchOrders();
  }, [patientid]);  // Include patientid in the dependency array to fetch orders when patientid changes

  const handleDeleteOrder = async (orderId) => {
    try {
      await axios.delete(`http://localhost:7000/api/patient/order/remove/${orderId}`, { withCredentials: true });
      setOrders(orders.filter((order) => order._id !== orderId));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1>Order Information</h1>
      {error && <p>{error}</p>}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Amount</th>
            <th>Price</th>
            <th>Status</th>
            <th>Total Amount</th> {/* Corrected the case of the column name */}
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order._id}>
              <td>{order.name}</td>
              <td>{order.amount}</td>
              <td>{order.price}</td>
              <td>{order.status}</td>
              <td>{order.totalAmount}</td>
              <td>
                <button onClick={() => handleDeleteOrder(order._id)}>Cancel Order</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrderTable;
