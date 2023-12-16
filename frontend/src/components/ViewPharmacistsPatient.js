import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import { AppBar, Paper, Button, Toolbar, Container, Grid, TextField,CircularProgress, ListItemButton , Drawer, List, ListItem, ListItemText } from '@mui/material';

import { AddCircleOutline, Person, LocalHospital,PersonSearch,ExitToApp ,AddShoppingCart } from '@mui/icons-material';
import '../Table.css';

const ViewPharmacistsPatient = () => {
    const { userid, patientid } = useParams();
    const patientDashboard = `/patient-dashboard/${userid}/${patientid}`;
    const PatientDashboard = `/patient-dashboard/${userid}/${patientid}`;
    const Medicine = `/patient-dashboard/${userid}/${patientid}/medicine`;
    const Cart = `/patient-dashboard/${userid}/${patientid}/cart`;
    const OrderTable = `/patient-dashboard/${userid}/${patientid}/order`;
    const ChangeMyPassword = `/patient-dashboard/${userid}/${patientid}/chnageMyPassword`;

    const [pharmacists, setPharmacists] = useState([]);
    const [error, setError] = useState(null);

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

    return (
        <div>
            <AppBar style={{ backgroundColor: '#0066ff' }}>
                <Toolbar>
                <Button
                    color="inherit"
                    startIcon={<PersonSearch />}
                    style={{ fontSize: '18px', marginRight: 800 }}
                >
                    Chat with Pharmacists
                </Button>

                <Button
                    color= "inherit"
                    style={{ marginLeft: 300 }}
                    startIcon={<ExitToApp />}
                    component={RouterLink}
                    to={patientDashboard}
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
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={PatientDashboard}>
                        <ListItemButton>
                          <ListItemText primary="Dashboard" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={Medicine}>
                        <ListItemButton>
                          <ListItemText primary="Medicine" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={Cart}>
                        <ListItemButton>
                          <ListItemText primary="Cart" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={OrderTable}>
                        <ListItemButton>
                          <ListItemText primary="Order" />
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
                <Container  style={{  marginTop: '80px', backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)', overflowX:'auto', maxWidth:'100%' }}>       
                <table style={{ width: '100%' }}>
                    <thead>
                      <tr >
                        <th >Name</th>
                        <th >Email</th>
                        <th >Hourly Rate</th>
                        <th >Affiliation</th>
                        <th >Chat</th>
                      </tr>
                    </thead>
                    <tbody>
                    {pharmacists.map((pharmacist, index) => (
                          <tr key={pharmacist._id} style={{ color:'#4d8aff' , backgroundColor: index % 2 === 0 ? '#f7faff' : '#e6efff' }}>
                            <td >{pharmacist.name}</td>
                            <td >{pharmacist.email}</td>
                            <td >{pharmacist.hourlyRate}</td>
                            <td >{pharmacist.affiliation}</td>
                            <td >
                            <button 
                        type="submit" 
                        style={{  cursor: 'pointer',
                        transition: 'background-color 0.3s ease',alignContent: 'center' ,backgroundColor: '#0000ff', color: 'white', borderRadius: '4px',     padding: '15% 15%' }} 
                       
                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'lightblue'}
                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#0000ff'}
                        onClick={() => window.location.href=`/patient-dashboard/${userid}/${patientid}/viewPharmacists/${pharmacist.userData}/${pharmacist._id}`}

                    >
                        Chat
                    </button>
                             
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </Container>
              </Grid>
            </Grid>
        </div>
    )
};

export default ViewPharmacistsPatient;