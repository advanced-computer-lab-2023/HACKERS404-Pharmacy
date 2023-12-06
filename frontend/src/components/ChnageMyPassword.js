import React, { useState, useEffect} from 'react';
import axios from 'axios';
import { AppBar, Typography, Button, Toolbar, Container, Grid, TextField,CircularProgress } from '@mui/material';
import { AddCircleOutline, LocalPharmacy, Person,  LocalHospital,ManageAccounts } from '@mui/icons-material';
import { Link as RouterLink, useParams } from 'react-router-dom';




const image = require('./Background.png');


function ChangeMyPassword() {
  const { userid , patientid} = useParams();
  const [formData, setFormData] = useState({
    oldPassword: '',
    newPassword: '',
  });
  const PatientDashboard = `/patient-dashboard/${userid}/${patientid}`;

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
       <div style={{
            position: 'absolute',
            top: '64px',
            left: 0,
            height: '100%',
            width: '100%',
            backgroundImage: `url(${image})`, // Replace with the actual path to your image
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundColor: '#f8f8f8',
        }}>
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
                      to={PatientDashboard}
                      onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                      onMouseOut={(e) => e.currentTarget.style.color = ''}
                    >
                      Back
                    </Button>
                </Toolbar>
            </AppBar>
            <Container maxWidth="sm" style={{ marginLeft: 40, marginTop: 50, backgroundColor: '#f8f8f8', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>       
              <form onSubmit={handleSubmit}>
              
                <Grid container spacing={3} direction="column">
                  <Grid item>
                  <label htmlFor="username" style={{ fontSize: '20px', color: '#333' }}>Current Password</label>
                  <br>
                  </br>

                    <TextField label="Enter your current password" name="oldPassword" type="password" required onChange={handleChange} fullWidth />
                  </Grid>
                  <Grid item>
                  <label htmlFor="password" style={{ fontSize: '20px', color: '#333' }}>New Password</label>
                  <br>
                  </br>
                    <TextField label="Enter your new password" name="newPassword" type="password" required onChange={handleChange} fullWidth />
                  </Grid>
                  <Grid item>
                    <Button type="submit" variant="contained" color="primary" disabled={loading}>
                      {loading ? <CircularProgress size={24} /> : 'Change Password'}
                    </Button>
                  </Grid>
                </Grid>
              </form>
              <div>
                {success && <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>Password changed successfully!</p>}
                {error && <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>{error}</p>}
              </div>
               </Container>
            
           
        </div>
      
    
  );
}

export default ChangeMyPassword;
