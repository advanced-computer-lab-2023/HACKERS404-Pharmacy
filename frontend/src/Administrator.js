import React, { useState } from 'react';
import axios from 'axios';
import { Button, TextField, Grid, AppBar, Toolbar, Paper, List, ListItem, ListItemButton, ListItemText, Container } from '@mui/material';
import { AdminPanelSettings, ExitToApp } from '@mui/icons-material';
import { Link as RouterLink, useParams } from 'react-router-dom';



function Administrator() {
  const { userid } = useParams();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pharmacistId, setPharmacistId] = useState('');
  const [patientId, setPatientId] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false); 
  const AdminDashboard = `/admin-dashboard/${userid}`;
  const Medicine = `/admin-dashboard/medicine`;
  const Pharmacist = `/admin-dashboard/pharmacist`;
  const Patient = `/admin-dashboard/patient`;
  const ChangeMyPassword = `/admin-dashboard/${userid}/chnageMyPassword`;
  const Adminstrator = '/admin-dashboard/admin';
  const ApprovePharmacist = `/admin-dashboard/${userid}/approvepharmacist`;

  const handleAddAdmin = async (e) => {
    e.preventDefault(); // Prevent default form submission
    setErrorMessage('');
    setIsLoading(true);

    if (!username || !email || !password) {
      setErrorMessage('Please fill in all fields');
      setIsLoading(false);
      return;
    }

    try {

      const response = await axios.post('http://localhost:7000/api/adminstrator/createAdmin', { username, email,password }, { withCredentials: true });
      setUsername(''); // Clear form fields
      setEmail('');
      setPassword('');
      console.log(response.data);
    } catch (error) {
      setErrorMessage('Failed to add administrator. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };



  const handleRemovePharmacist = async () => {
    try {
      const response = await axios.delete(`http://localhost:7000/api/adminstrator/removePharmacist/${pharmacistId}`, { withCredentials: true });
      console.log(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleRemovePatient = async () => {
    try {
      const response = await axios.delete(`http://localhost:7000/api/adminstrator/removePatient/${patientId}`, { withCredentials: true });
      console.log(response.data);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div>
      <AppBar style={{ backgroundColor: '#0066ff' }}>
        <Toolbar>
          <Button
            color="inherit"
            startIcon={<AdminPanelSettings />}
            style={{ fontSize: '18px', marginRight: 950 }}
          >
            Administrator
          </Button>
  
          <Button
            color="inherit"
            style={{ marginLeft: 270 }}
            startIcon={<ExitToApp />}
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
          <Paper style={{ backgroundColor: '#f7fcfe', color: 'black', marginTop: '100px', marginLeft: '10px' }}>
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
                        <ListItemButton style={{backgroundColor: '#56cdf1'}}>
                          <ListItemText primary="Adminstrator" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={ApprovePharmacist}>
                        <ListItemButton>
                          <ListItemText primary="Approve Pharmacist" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }}  component={RouterLink} to={ChangeMyPassword}>
                        <ListItemButton>
                          <ListItemText primary="Change Password" />
                        </ListItemButton>
                      </ListItem>
                    </List>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={8} md={6} lg={4}>
        <Paper style={{ padding: '70px', marginTop: '100px', marginBottom: '16px', borderRadius: '15px', maxWidth: '500px', width: '100%', marginLeft: '200px' }}>
      <form onSubmit={handleAddAdmin}>
      <Grid container spacing={3} direction="column">
        <Grid item>
          <label htmlFor="Username" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif' }}>Username</label>
          <br />
          <TextField label="Enter the username" name="username" required value={username} onChange={(e) => setUsername(e.target.value)} fullWidth />
        </Grid>
        <Grid item>
          <label htmlFor="Email" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif' }}>Email</label>
          <br />
          <TextField label="Enter the email" name="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} fullWidth />
        </Grid>
        <Grid item>
          <label htmlFor="Password" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif' }}>Password</label>
          <br />
          <TextField label="Enter the password" name="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} fullWidth />
        </Grid>
        <Grid item>
          <Button 
            type="submit" 
            variant="contained" 
            style={{ 
              backgroundColor: '#56cdf1', 
              color: 'black', 
              padding: '10px 35px', 
              textAlign: 'center', 
              textDecoration: 'none', 
              display: 'inline-block', 
              fontSize: '16px', 
              margin: '4px 0px', 
              cursor: 'pointer',
              transition: 'background-color 0.3s ease',
              borderRadius: '4px',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = 'lightblue';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = '#56cdf1';
            }}
            disabled={isLoading}
          >
            {isLoading ? 'Adding...' : 'Add Administrator'}
          </Button>
        </Grid>
      </Grid>
    </form>
    {errorMessage && <div style={{ color: 'red', marginTop: '10px' }}>{errorMessage}</div>}
  </Paper>
</Grid>
      </Grid>
    </div>
  );
}

export default Administrator;
 