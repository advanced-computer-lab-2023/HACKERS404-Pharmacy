import React, { useState, useEffect} from 'react';
import axios from 'axios';
import { AppBar, Paper, Button, Toolbar, Container, Grid, TextField,CircularProgress, ListItemButton , Drawer, List, ListItem, ListItemText } from '@mui/material';
import { AddCircleOutline, LocalPharmacy, Person,  LocalHospital,ManageAccounts } from '@mui/icons-material';
import { Link as RouterLink, useParams } from 'react-router-dom';




const image = require('./Background.png');


function ChangeMyPassword() {
  const { userid } = useParams();
  const [formData, setFormData] = useState({
    oldPassword: '',
    newPassword: '',
  });
  const AdminDashboard = `/admin-dashboard/${userid}`;
  const Medicine = `/admin-dashboard/medicine`;
  const Pharmacist = `/admin-dashboard/pharmacist`;
  const Patient = `/admin-dashboard/patient`;
  const ChangeMyPassword = `/patient-dashboard/${userid}/chnageMyPassword`;
  const Adminstrator = '/admin-dashboard/admin';
  const ApprovePharmacist = `/admin-dashboard/${userid}/approvepharmacist`;

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  useEffect(() => {
    // Disable scrolling when the component mounts
    document.body.style.overflow = 'hidden';
  
    // Re-enable scrolling when the component is unmounted
    return () => {
      document.body.style.overflow = 'auto';
    };
      }, []);


  

  
  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const response = await axios.put(`http://localhost:7000/api/adminstrator/changeMyPassword/${userid}`, formData, { withCredentials: true });
      console.log('Data saved:', response.data);

      if (response.data.message === 'Password changed successfully') {
        setSuccess(true);
        setError(null);
      } else if(response.data.message === "Old password does not match") {
        setSuccess(false);
        setError( 'Old password does not match');
      }else{
        setSuccess(false);
        setError( 'New password is not strong enough');
      }
    } catch (error) {
      console.error('Error saving data:', error);
      setSuccess(false);
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  return (
       <div >
            <AppBar style={{ backgroundColor: '#0066ff' }}>
                <Toolbar>
                    <Button color="inherit" startIcon={<ManageAccounts />}  style={{ flexGrow: 1,fontSize: '18px',  marginRight: 950 }}>
                        Change your password
                    </Button>
                    <Button
                      color= "inherit"
                      style={{ marginLeft: 130 }}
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
            <Grid item xs={3}>
                  <Paper style={{ backgroundColor: '#f7fcfe' , color: 'black', marginTop: '110px', marginLeft: '100px'}}>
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

              <Grid item xs={6}>
                <Container maxWidth="sm" style={{ marginTop: 150, marginLeft: 170, backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>       
                  <form onSubmit={handleSubmit}>
                    <Grid container spacing={3} direction="column">
                      <Grid item>
                        <label htmlFor="username" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif'  }}>Current Password</label>
                        <br>
                        </br>
                        <TextField label="Enter your current password" name="oldPassword" type="password" required onChange={handleChange} fullWidth />
                      </Grid>
                      <Grid item>
                        <label htmlFor="password" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif'  }}>New Password</label>
                        <br>
                        </br>
                        <TextField label="Enter your new password" name="newPassword" type="password" required onChange={handleChange} fullWidth />
                      </Grid>
                      <Grid item>
                        

                        <button 
                        type="submit" 
                        disabled={loading} 
                        style={{ 
                            backgroundColor: '#56cdf1', 
                            color: 'black', 
                            padding: '15px 32px', 
                            textAlign: 'center', 
                            textDecoration: 'none', 
                            display: 'inline-block', 
                            fontSize: '16px', 
                            margin: '4px 0px', 
                            cursor: 'pointer',
                            transition: 'background-color 0.3s ease',
                            borderRadius: '4px',

                        }}
                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'lightblue'}
                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#56cdf1'}
                    >
                        {loading ? 'Changing' : 'Change Password'}
                    </button>
                      </Grid>
                    </Grid>
                  </form>
                  <div>
                    {success && <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>Password changed successfully!</p>}
                    {error && <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>{error}</p>}
                  </div>
                </Container>
              </Grid>
            </Grid>
            
           
        </div>
      
    
  );
}

export default ChangeMyPassword;
