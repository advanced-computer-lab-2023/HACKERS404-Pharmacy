import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import { AppBar, Paper, Button, Toolbar, Container, Grid, TextField,CircularProgress, ListItemButton , Drawer, List, ListItem, ListItemText } from '@mui/material';

import { AddCircleOutline, Person, LocalHospital,PersonSearch,ExitToApp ,AddShoppingCart } from '@mui/icons-material';
import '../Table.css';

const ViewDoctors = () => {
    const { userid, pharmacistid } = useParams();
    const pharmacistDashboard = `/pharmacist-dashboard/${userid}/${pharmacistid}`;
    const [doctors, setDoctors] = useState([]);

    useEffect(() => {
        const fetchDoctors = async () => {
          try {
            const response = await axios.get('http://localhost:7000/getAllDoctors', { withCredentials: true });
            setDoctors(response.data);
          } catch (err) {
            console.error(err);
          }
        };
    
        fetchDoctors();
    }, []);
    return (
        <div>
            <AppBar style={{ backgroundColor: '#0066ff' }}>
                <Toolbar>
                <Button
                    color="inherit"
                    startIcon={<PersonSearch />}
                    style={{ fontSize: '18px', marginRight: 900 }}
                >
                   Chat with Doctors
                </Button>

                <Button
                    color= "inherit"
                    startIcon={<ExitToApp />}
                    component={RouterLink}
                    to={pharmacistDashboard}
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
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={`/pharmacist-dashboard/${userid}/${pharmacistid}`}>
                        <ListItemButton>
                          <ListItemText primary="Dashboard" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={`/pharmacist-dashboard/medicine`}>
                        <ListItemButton>
                          <ListItemText primary="Medicine" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink}>
                        <ListItemButton style={{backgroundColor: '#56cdf1'}}>
                          <ListItemText primary="Doctors" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }}  component={RouterLink} to={`/pharmacist-dashboard/${userid}/${pharmacistid}/chnageMyPassword`}>
                        <ListItemButton >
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
                        <th >Action</th>
                      </tr>
                    </thead>
                    <tbody>
                    {doctors.map((doctor, index) => (
                          <tr key={doctor._id} style={{ color:'#4d8aff' , backgroundColor: index % 2 === 0 ? '#f7faff' : '#e6efff' }}>
                            <td >{doctor.name}</td>
                            <td >{doctor.email}</td>
                            <td >{doctor.hourlyRate}</td>
                            <td >{doctor.affiliation}</td>
                            <td >
                            <button 
                        type="submit" 
                        style={{  cursor: 'pointer',
                        transition: 'background-color 0.3s ease',alignContent: 'center' ,backgroundColor: '#0000ff', color: 'white', borderRadius: '4px',     padding: '15% 15%' }} 
                       
                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'lightblue'}
                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#0000ff'}
                        onClick={() => {window.location.href=`/pharmacist-dashboard/${userid}/${pharmacistid}/viewDoctors/chatWithDoctor/${doctor.userData}/${doctor._id}`}}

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
    );
};

export default ViewDoctors;