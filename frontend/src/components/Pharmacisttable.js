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

const image = require('./Background.png');


const Pharmacisttable = () => {
  const { userid } = useParams();

  const [pharmacists, setPharmacists] = useState([]);
  const [error, setError] = useState(null);
  const AdminDashboard = `/admin-dashboard/${userid}`;

  useEffect(() => {
    const fetchPharmacists = async () => {
      try {
        const response = await axios.get('http://localhost:7000/api/adminstrator/Pharmacist', { withCredentials: true });
        setPharmacists(response.data);
      } catch (err) {
        setError('Error fetching pharmacist data');
        console.error(err);
      }
    };

    

    fetchPharmacists();
  }, []);


  useEffect(() => {
    // Disable scrolling when the component mounts
    document.body.style.overflow = 'hidden';
  
    // Re-enable scrolling when the component is unmounted
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  const handleDeletePharmacist = async (pharmacistId) => {
    try {
      await axios.delete(`http://localhost:7000/api/adminstrator/removePharmacist/${pharmacistId}`, { withCredentials: true });
      setPharmacists(pharmacists.filter((pharmacist) => pharmacist._id !== pharmacistId));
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
          Pharmacist Information
          </Button>

          <Button
            color= "inherit"
            style={{ marginLeft: 200 }}
            startIcon={<AddCircleOutline />}
            component={RouterLink}
            to={AdminDashboard}
            onMouseOver={(e) => e.currentTarget.style.color = 'white'}
            onMouseOut={(e) => e.currentTarget.style.color = ''}
          >
            Back
          </Button>
        </Toolbar>
      </AppBar>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <table style={{ width: '50%', marginTop: '20px',marginLeft: '20px', borderCollapse: 'collapse', borderRadius: '25px' }}>
        <thead>
          <tr style={{ backgroundColor: '#0066ff', color: '#f6f8ff',  textAlign: 'left', borderRadius: '25px'  }}>
            <th style={{ padding: '10px', fontFamily: 'Open Sans', fontWeight: 700 }}>Username</th>
            <th style={{ padding: '10px', fontFamily: 'Open Sans', fontWeight: 700 }}>Name</th>
            <th style={{ padding: '10px', fontFamily: 'Open Sans', fontWeight: 700 }}>Email</th>
            <th style={{ padding: '10px', fontFamily: 'Open Sans', fontWeight: 700 }}>Date Of Birth</th>
            <th style={{ padding: '10px', fontFamily: 'Open Sans', fontWeight: 700 }}>Hourly Rate</th>
            <th style={{ padding: '10px', fontFamily: 'Open Sans', fontWeight: 700 }}>Affiliation</th>
            <th style={{ padding: '10px', fontFamily: 'Open Sans', fontWeight: 700 }}>Educational Background</th>
            <th style={{ padding: '10px', fontFamily: 'Open Sans', fontWeight: 700 }}>Action</th>
          </tr>
        </thead>
        <tbody>
        {pharmacists.map((pharmacist, index) => (
              <tr key={pharmacist._id} style={{ color:'#4d8aff' ,borderBottom: '1px solid #ddd', backgroundColor: index % 2 === 0 ? '#f7faff' : '#e6efff' }}>
                <td style={{ padding: '10px', fontFamily: 'Open Sans', fontWeight: 700 }}>{pharmacist.username}</td>
                <td style={{ padding: '10px', fontFamily: 'Open Sans', fontWeight: 700 }}>{pharmacist.name}</td>
                <td style={{ padding: '10px', fontFamily: 'Open Sans', fontWeight: 700 }}>{pharmacist.email}</td>
                <td style={{ padding: '10px', fontFamily: 'Open Sans', fontWeight: 700 }}>{pharmacist.dateOfBirth}</td>
                <td style={{ padding: '10px', fontFamily: 'Open Sans', fontWeight: 700 }}>{pharmacist.hourlyRate}</td>
                <td style={{ padding: '10px', fontFamily: 'Open Sans', fontWeight: 700 }}>{pharmacist.affiliation}</td>
                <td style={{ padding: '10px', fontFamily: 'Open Sans', fontWeight: 700 }}>{pharmacist.educationalBackground}</td>
                <td style={{ padding: '10px', fontFamily: 'Open Sans', fontWeight: 700 }}>
                  <button style={{ backgroundColor: '#f44336', color: 'white', border: 'none', cursor: 'pointer', padding: '10px 20px' }} onClick={() => handleDeletePharmacist(pharmacist._id)}>Delete</button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default Pharmacisttable;
