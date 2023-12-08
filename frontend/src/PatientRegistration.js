import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AppBar, Typography, Button, Toolbar, Container, Grid, TextField, FormControl, MenuItem, Select, InputLabel } from '@mui/material';
import { AddCircleOutline, LocalPharmacy, Person,  LocalHospital } from '@mui/icons-material';
import {Link as RouterLink} from 'react-router-dom';



const image = require('./components/Background.png');

function PatientRegistration() {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    name: '',
    email: '',
    password: '',
    dateOfBirth: '',
    gender: '',
    mobileNumber: '',
    emergencyContactFullName: '',
    emergencyContactMobileNumber: '',
    emergencyContactRelation: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const Login = '/';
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
      const response = await axios.post('http://localhost:7000/api/register-patient', formData);
      console.log('Data saved:', response.data);
      setError("You have successfully registered!");

    } catch (error) {
      console.error('Error saving data:', error);
      setError('Error saving data', error.response ? error.response.data : error.message);

    }finally {
      setLoading(false);
  }
  };
  
  
  


  return (
     <div >
  <Container maxWidth="sm" style={{ margin: '150px auto', backgroundColor: '#f8f8f8', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>       

    <form onSubmit={handleSubmit}>
      <Grid container spacing={3}>
        <Grid item xs={6}>
          <TextField label="Username" name="username" required onChange={handleChange} fullWidth />
        </Grid>
        {/* Other input fields similarly */}
        <Grid item xs={6}>
          <TextField label="Name" name="name" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item xs={6}>
          <TextField label="Email" name="email" type="email" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item xs={6}>
          <TextField label="Password" name="password" type="password" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item xs={6}>
          <TextField label="Date of Birth" name="dateOfBirth" type="date" required onChange={handleChange} fullWidth InputLabelProps={{ shrink: true }} />
        </Grid>
        <Grid item xs={6}>
          <FormControl fullWidth required>
            <InputLabel id="gender-label">Gender</InputLabel>
            <Select labelId="gender-label" name="gender" onChange={handleChange} displayEmpty value={formData.gender}>
              <MenuItem value=""><em>Select</em></MenuItem>
              <MenuItem value="male">Male</MenuItem>
              <MenuItem value="female">Female</MenuItem>
              <MenuItem value="other">Other</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={6}>
          <TextField label="Mobile Number" name="mobileNumber" required onChange={handleChange} fullWidth InputLabelProps={{ shrink: true }} />
        </Grid>
        <Grid item xs={6}>
          <TextField label="Emergency Contact Full Name" name="emergencyContactFullName" required onChange={handleChange} fullWidth InputLabelProps={{ shrink: true }} />
        </Grid>
        <Grid item  xs={6}>
          <TextField label="Emergency Contact Mobile Number" name="emergencyContactMobileNumber" required onChange={handleChange} fullWidth InputLabelProps={{ shrink: true }} />
        </Grid>
        {/* Add other form fields similarly */}
        <Grid item>
        <button 
                        type="submit" 
                        variant="contained"
                        disabled={loading} 
                        style={{ 
                            backgroundColor: '#0066ff', 
                            color: 'white', 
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
                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#0066ff'}
                    >
                        {loading ? 'Registering...' : 'Register'}
                    </button>        
                    </Grid>

      </Grid>

      
                  {error && 
                         <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>
                             {error}
                         </p>
                     }
    </form>

    
    </Container>

    </div>
  );
}

export default PatientRegistration;
