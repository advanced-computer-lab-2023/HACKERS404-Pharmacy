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
import { AddCircleOutline, Person, LocalHospital,PersonSearch,ManageAccounts ,AddShoppingCart } from '@mui/icons-material';
import '../Table.css';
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
            startIcon={<PersonSearch />}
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
      {error && <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>{error}</p>}
      <table style={{ width: '50%', marginTop: '20px',marginLeft: '20px', borderRadius: '8px' }}>
        <thead>
          <tr >
            <th >Username</th>
            <th >Name</th>
            <th >Email</th>
            <th >Date Of Birth</th>
            <th >Hourly Rate</th>
            <th >Affiliation</th>
            <th >Educational Background</th>
            <th >Action</th>
          </tr>
        </thead>
        <tbody>
        {pharmacists.map((pharmacist, index) => (
              <tr key={pharmacist._id} style={{ color:'#4d8aff' ,borderBottom: '1px solid #ddd', backgroundColor: index % 2 === 0 ? '#f7faff' : '#e6efff' }}>
                <td >{pharmacist.username}</td>
                <td >{pharmacist.name}</td>
                <td >{pharmacist.email}</td>
                <td >{pharmacist.dateOfBirth}</td>
                <td >{pharmacist.hourlyRate}</td>
                <td >{pharmacist.affiliation}</td>
                <td >{pharmacist.educationalBackground}</td>
                <td >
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
