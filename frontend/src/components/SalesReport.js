import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import {
  AppBar,
  Typography,
  Button,
  Toolbar,
  Container,
  Grid,
<<<<<<< HEAD
  TextField,
  Table,
  TableBody,
=======
  TextField
>>>>>>> 0c3e211ab0ad5976b4be434971483e3128047ea3
} from '@mui/material';
import { AddCircleOutline, Person, LocalHospital,ShoppingCartCheckout,ManageAccounts ,AddShoppingCart } from '@mui/icons-material';
import '../Table.css';


const image = require('./Background.png');

const Cartstable = () => {
  const { userid , patientid} = useParams();
    const [salesData, setSales] = useState([]);
    const [error, setError] = useState(null);
    const [dateFilter, setDateFilter] = useState('');
    const [medicineFilter, setMedicineFilter] = useState('');
<<<<<<< HEAD
    const {userid, patientid } = useParams();
    const patientDashboard = `/patient-dashboard/${userid}/${patientid}`;
=======
    const patientDashboard = `/patient-dashboard/${userid}/${patientid}`;

>>>>>>> 0c3e211ab0ad5976b4be434971483e3128047ea3

    useEffect(() => {
        const fetchSales = async () => {
            try {
                const response = await axios.get(`http://localhost:7000/api/pharmacist/sales`, {
                    withCredentials: true,
                });
                setSales(response.data);
            } catch (err) {
                setError('Error fetching Sales data');
                console.error(err);
            }
        };

        fetchSales();
    }, []);

    useEffect(() => {
        // Disable scrolling when the component mounts
        document.body.style.overflow = 'hidden';

        // Re-enable scrolling when the component is unmounted
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, []);


    const handleDateFilterChange = (event) => {
        setDateFilter(event.target.value);
    };

    const handleMedicineFilterChange = (event) => {
        setMedicineFilter(event.target.value);
    };


<<<<<<< HEAD
    const filteredSalesData = sales.filter((sales) => {
=======
    const filteredSalesData = salesData.filter((sales) => {
>>>>>>> 0c3e211ab0ad5976b4be434971483e3128047ea3
        if (dateFilter && !sales.name.includes(dateFilter)) {
            return false;
        }
        if (medicineFilter && !sales.medicineName.includes(medicineFilter)) {
            return false;
        }

        return true;
    });
    

    return (

        <div>  style={{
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

            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
            <TextField
                    label="Date"
                    variant="outlined"
                    size="small"
                    value={dateFilter}
                    onChange={handleDateFilterChange}
                    style={{ marginRight: '16px' }}
                />
                <TextField
                    label="Medicine"
                    variant="outlined"
                    size="small"
                    value={medicineFilter}
                    onChange={handleMedicineFilterChange}
                    style={{ marginRight: '16px' }}
                />
            </div>

            <table style={{ width: '70%', marginTop: '20px',marginLeft: '20px', borderRadius: '8px' }}>
        <thead>
          <tr>
            <th>Medicine</th>
            <th>Month</th>
            <th>Amount</th>
            <th>Price</th>
            <th>Total</th>
            {/* Add other relevant headers */}
          </tr>
        </thead>
        <tbody>
          {filteredSalesData.map((sale) => {
            return (
              <tr key={sale._id}>
                <td>{sale.medicineName}</td>
                <td>{sale.month}</td>
                <td>{sale.amount}</td>
                <td>{sale.price}</td>
                <td>{sale.total}</td>
                {/* Add other relevant data */}
              </tr>
            );
          })}
        </tbody>
        </table>


        </div>

    );

};

export default Cartstable;  
