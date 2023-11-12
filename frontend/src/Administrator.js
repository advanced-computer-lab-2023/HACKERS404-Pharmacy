import React, { useState } from 'react';
import axios from 'axios';
import { Button, TextField, Grid } from '@mui/material';

function Administrator() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pharmacistId, setPharmacistId] = useState('');
  const [patientId, setPatientId] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false); // To handle loading state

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

      const response = await axios.post('http://localhost:8000/api/adminstrator/createAdmin', { username, email,password }, { withCredentials: true });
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
      const response = await axios.delete(`http://localhost:8000/api/adminstrator/removePharmacist/${pharmacistId}`, { withCredentials: true });
      console.log(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleRemovePatient = async () => {
    try {
      const response = await axios.delete(`http://localhost:8000/api/adminstrator/removePatient/${patientId}`, { withCredentials: true });
      console.log(response.data);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div>
      <h1>Admin Page</h1>
      <form onSubmit={handleAddAdmin}>
        <Grid container spacing={2} alignItems="center">
          {/* Username */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </Grid>
          {/* Email */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              type="email"
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Grid>
          {/* Password */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              type="password"
              label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Grid>
          {/* Add Admin Button */}
          <Grid item>
            <Button variant="contained" type="submit" disabled={isLoading}>
              {isLoading ? 'Adding...' : 'Add Administrator'}
            </Button>
          </Grid>
        </Grid>
      </form>

      {/* Error Message Display */}
      {errorMessage && <div style={{ color: 'red', marginTop: '10px' }}>{errorMessage}</div>}

      <form onSubmit={handleRemovePharmacist}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Pharmacist ID"
              value={pharmacistId}
              onChange={(e) => setPharmacistId(e.target.value)}
            />
          </Grid>
          <Grid item>
            <Button variant="contained" type="submit">
              Remove Pharmacist
            </Button>
          </Grid>
        </Grid>
      </form>

      {/* Form for Removing Patient */}
      <form onSubmit={handleRemovePatient}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Patient ID"
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
            />
          </Grid>
          <Grid item>
            <Button variant="contained" type="submit">
              Remove Patient
            </Button>
          </Grid>
        </Grid>
      </form>
    </div>
  );
}

export default Administrator;
 