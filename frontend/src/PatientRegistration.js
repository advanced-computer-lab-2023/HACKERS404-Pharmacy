import React, { useState } from 'react';
import axios from 'axios';
import { Button, TextField, Select, MenuItem, InputLabel, FormControl, Typography, Grid } from '@mui/material';

function PatientRegistration() {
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




  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.post('http://localhost:7000/api/register-patient', formData);
      console.log('Data saved:', response.data);
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };
  
  
  


  return (
    <form onSubmit={handleSubmit}>
      <Typography variant="h4" gutterBottom>Patient Registration</Typography>
      <Grid container spacing={3} direction="column">
        <Grid item>
          <TextField label="Username" name="username" required onChange={handleChange} fullWidth />
        </Grid>
        {/* Other input fields similarly */}
        <Grid item>
          <TextField label="Name" name="name" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
          <TextField label="Email" name="email" type="email" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
          <TextField label="Password" name="password" type="password" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
          <TextField label="Date of Birth" name="dateOfBirth" type="date" required onChange={handleChange} fullWidth InputLabelProps={{ shrink: true }} />
        </Grid>
        <Grid item>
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
        <Grid item>
          <TextField label="Mobile Number" name="mobileNumber" required onChange={handleChange} fullWidth InputLabelProps={{ shrink: true }} />
        </Grid>
        <Grid item>
          <TextField label="Emergency Contact Full Name" name="emergencyContactFullName" required onChange={handleChange} fullWidth InputLabelProps={{ shrink: true }} />
        </Grid>
        <Grid item>
          <TextField label="Emergency Contact Mobile Number" name="emergencyContactMobileNumber" required onChange={handleChange} fullWidth InputLabelProps={{ shrink: true }} />
        </Grid>
        {/* Add other form fields similarly */}
        <Grid item>
          <Button type="submit" variant="contained" color="primary">Register</Button>
        </Grid>
      </Grid>
    </form>
  );
}

export default PatientRegistration;
