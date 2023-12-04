import React, { useState } from 'react';
import axios from 'axios';
import { Button, TextField, Typography, Grid, CircularProgress } from '@mui/material';
import { Link as RouterLink, useParams } from 'react-router-dom';

function ChangeMyPassword() {
  const { userid } = useParams();
  const [formData, setFormData] = useState({
    oldPassword: '',
    newPassword: '',
  });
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
    <div>
      <form onSubmit={handleSubmit}>
        <Typography variant="h4" gutterBottom>
          Change your password
        </Typography>
        <Grid container spacing={3} direction="column">
          <Grid item>
            <TextField label="Current Password" name="oldPassword" type="password" required onChange={handleChange} fullWidth />
          </Grid>
          <Grid item>
            <TextField label="New Password" name="newPassword" type="password" required onChange={handleChange} fullWidth />
          </Grid>
          <Grid item>
            <Button type="submit" variant="contained" color="primary" disabled={loading}>
              {loading ? <CircularProgress size={24} /> : 'Change Password'}
            </Button>
          </Grid>
        </Grid>
      </form>
      <div>
        {success && <p>Password changed successfully!</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </div>
    </div>
  );
}

export default ChangeMyPassword;
