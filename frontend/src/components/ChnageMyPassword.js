import React, { useState } from 'react';
import axios from 'axios';
import { Button, TextField, Select, MenuItem, InputLabel, FormControl, Typography, Grid } from '@mui/material';
import {Link as RouterLink, useParams} from 'react-router-dom';


function ChangeMyPassword() {
  const {userid} = useParams();
  const [formData, setFormData] = useState({
    oldPassword: '',
    newPassword: '',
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
      const response = await axios.put(`/api/adminstrator/changeMyPassword/${userid}`, formData);
      console.log('Data saved:', response.data);
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };
  
  
  


  return (
    <form onSubmit={handleSubmit}>
      <Typography variant="h4" gutterBottom>Change your password</Typography>
      <Grid container spacing={3} direction="column">
        <Grid item>
          <TextField label="Current Password" name="oldPassword" type="password" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
          <TextField label="New Password" name="newPassword" type="password" required onChange={handleChange} fullWidth />
        </Grid>
       
       
        <Grid item>
          <Button type="submit" variant="contained" color="primary">Register</Button>
        </Grid>
      </Grid>
    </form>
  );
}

export default ChangeMyPassword;
