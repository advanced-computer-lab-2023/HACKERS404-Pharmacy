import React, { useState } from 'react';
import axios from 'axios';
import { Button, TextField, Grid } from '@mui/material';

function Administrator() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [pharmacistId, setPharmacistId] = useState('');
  const [patientId, setPatientId] = useState('');

  const handleAddAdmin = async () => {
    try {
      const response = await axios.post('http://localhost:8000/api/adminstrator/createAdmin', { username, password }, { withCredentials: true });
      console.log(response.data);
    } catch (error) {
      console.error(error);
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
      <form>
        <Grid container spacing={2} alignItems="center">
          <Grid item>
            <TextField
              label="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </Grid>
          <Grid item>
            <TextField
              label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Grid>
          <Grid item>
            <Button variant="contained" onClick={handleAddAdmin}>
              Add Administrator
            </Button>
          </Grid>
        </Grid>
        <Grid container spacing={2} alignItems="center">
          <Grid item>
            <TextField
              label="Pharmacist ID"
              value={pharmacistId}
              onChange={(e) => setPharmacistId(e.target.value)}
            />
          </Grid>
          <Grid item>
            <Button variant="contained" onClick={handleRemovePharmacist}>
              Remove Pharmacist
            </Button>
          </Grid>
        </Grid>
        <Grid container spacing={2} alignItems="center">
            <Grid item>
              <TextField
                label="Patient ID"
                value={patientId}
                onChange={(e) => setPatientId(e.target.value)}
              />
            </Grid>
            <Grid item>
              <Button variant="contained" onClick={handleRemovePatient}>
                Remove Patient
              </Button>
            </Grid>
          </Grid>
        </form>
      </div>
    );
}

export default Administrator;