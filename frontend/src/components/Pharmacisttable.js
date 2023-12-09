import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import { AppBar, Paper, Button, Toolbar, Container, Grid, TextField,CircularProgress, ListItemButton , Drawer, List, ListItem, ListItemText } from '@mui/material';

import { AddCircleOutline, Person, LocalHospital,PersonSearch,ManageAccounts ,AddShoppingCart } from '@mui/icons-material';
import '../Table.css';
const image = require('./Background.png');


const Pharmacisttable = () => {
  const { userid } = useParams();

  const [pharmacists, setPharmacists] = useState([]);
  const [error, setError] = useState(null);
  const AdminDashboard = `/admin-dashboard/${userid}`;
  const Medicine = `/admin-dashboard/medicine`;
  const Pharmacist = `/admin-dashboard/pharmacist`;
  const Patient = `/admin-dashboard/patient`;
  const ChangeMyPassword = `/patient-dashboard/${userid}/chnageMyPassword`;
  const Adminstrator = '/admin-dashboard/admin';
  const ApprovePharmacist = `/admin-dashboard/${userid}/approvepharmacist`;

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
      <div    >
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
      <Grid container spacing={12}>
            <Grid item xs={2}>
                  <Paper style={{ backgroundColor: '#f7fcfe' , color: 'black', marginTop: '80px', marginLeft: '10px'}}>
                    <List> 
                    <ListItem style={{color: 'white',fontFamily: 'Arial, sans-serif' }} >
                       <ListItemButton  style={{backgroundColor: '#000000'}}>
                          <ListItemText primary="Navigate" />
                        </ListItemButton>              
                      </ListItem>   
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={AdminDashboard}>
                        <ListItemButton>
                          <ListItemText primary="Dashboard" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={Medicine}>
                        <ListItemButton>
                          <ListItemText primary="Medicine" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={Pharmacist}>
                        <ListItemButton>
                          <ListItemText primary="Pharmacist" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={Patient}>
                        <ListItemButton>
                          <ListItemText primary="Patient" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={Adminstrator}>
                        <ListItemButton>
                          <ListItemText primary="Adminstrator" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={ApprovePharmacist}>
                        <ListItemButton>
                          <ListItemText primary="Approve Pharmacist" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }}  component={RouterLink} to={ChangeMyPassword}>
                        <ListItemButton style={{backgroundColor: '#56cdf1'}}>
                          <ListItemText primary="Change Password" />
                        </ListItemButton>
                      </ListItem>
                    </List>
                  </Paper>
                
              </Grid>

              <Grid item xs={9}>
                <Container  style={{  marginTop: 80, marginLeft: 20, backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>       
                <table style={{ width: '100%' }}>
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
                          <tr key={pharmacist._id} style={{ color:'#4d8aff' , backgroundColor: index % 2 === 0 ? '#f7faff' : '#e6efff' }}>
                            <td >{pharmacist.username}</td>
                            <td >{pharmacist.name}</td>
                            <td >{pharmacist.email}</td>
                            <td >{pharmacist.dateOfBirth}</td>
                            <td >{pharmacist.hourlyRate}</td>
                            <td >{pharmacist.affiliation}</td>
                            <td >{pharmacist.educationalBackground}</td>
                            <td >
                            <button 
                        type="submit" 
                        style={{  cursor: 'pointer',
                        transition: 'background-color 0.3s ease', backgroundColor: '#f44336', color: 'white', borderRadius: '4px',     padding: '10px 20px' }} 
                       
                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'lightblue'}
                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#f44336'}
                        onClick={() => handleDeletePharmacist(pharmacist._id)}

                    >
                        Delete
                    </button>
                             
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </Container>
              </Grid>
            </Grid>
      {error && <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>{error}</p>}
     
    </div>
  );
};

export default Pharmacisttable;
