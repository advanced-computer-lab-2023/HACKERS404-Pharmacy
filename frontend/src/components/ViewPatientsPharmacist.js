import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import { AppBar, Paper, Button, Toolbar, Container, Grid, TextField,CircularProgress, ListItemButton , Drawer, List, ListItem, ListItemText } from '@mui/material';

import { AddCircleOutline, Person, LocalHospital,PersonSearch,ManageAccounts ,AddShoppingCart } from '@mui/icons-material';
import '../Table.css';

const ViewPatientsPharmacist = () => {
    const { userid, pharmacistid } = useParams();
    const [patients, setPatients] = useState([]);


    useEffect(() => {
        const fetchPatients = async () => {
          try {
            const response = await axios.get('http://localhost:7000/api/adminstrator/Patient', { withCredentials: true });
            setPatients(response.data);
          } catch (err) {
            console.error(err);
          }
        };
    
        fetchPatients();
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
                    Chat With Patients
                </Button>

                <Button
                    color= "inherit"
                    style={{ marginLeft: 250 }}
                    startIcon={<AddCircleOutline />}
                    component={RouterLink}
                    to={`/pharmacist-dashboard/${userid}/${pharmacistid}`}
                    onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                    onMouseOut={(e) => e.currentTarget.style.color = ''}
                >
                    Back
                </Button>
                </Toolbar>
            </AppBar>

            <Grid container spacing={2}>
            <Grid item xs={1.6}>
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
                          <ListItemText primary="Patients" />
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

              <Grid item xs={10.3}>
              <Container  style={{ marginTop: 80, marginRight: 30, backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)', overflowX:'auto', maxWidth:'100%', overflowY:'auto', maxHeight:'100%' }}>       

                    <table style={{  marginRight: 10}}>
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Gender</th>
                          <th>MobileNumber</th>
                          <th>Emergency Contact Full Name</th>
                          <th>Emergency Contact Mobile Number</th>
                          <th>Emergency Contact Relation</th> {/* I have doubts about this one in particular. I think we should remove it. */}
                          <th>Chat</th>
                        </tr>
                      </thead>
                      <tbody>
                        {patients.map((patient, index) => (
                          <tr key={patient._id}   style={{color:'#4d8aff' , backgroundColor: index % 2 === 0 ? '#f7faff' : '#e6efff' }}> 
                            <td>{patient.name}</td>
                            <td>{patient.email}</td>
                            <td>{patient.gender}</td>
                            <td>{patient.mobileNumber}</td>
                            <td>{patient.emergencyContactFullName}</td>
                            <td>{patient.emergencyContactMobileNumber}</td>
                            <td>{patient.emergencyContactRelation}</td>
                            <td>
                            <button 
                                      type="submit" 
                                      style={{  cursor: 'pointer',
                                      transition: 'background-color 0.3s ease', backgroundColor: '#0000ff', color: 'white', borderRadius: '4px',     padding: '10px 20px' }} 
                                    
                                      onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'lightblue'}
                                      onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#0000ff'}
                                    onClick={() => window.location.href = `/pharmacist-dashboard/${userid}/${pharmacistid}/viewPatients/chatWithPatient/${patient.userData}/${patient._id}`}

                                  >
                                      Chat
                                  </button>              </td>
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

export default ViewPatientsPharmacist;