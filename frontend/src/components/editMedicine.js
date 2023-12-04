import React, { useState } from 'react';
import axios from 'axios';
import { Button, TextField, Typography, Grid } from '@mui/material';
import {Link as RouterLink, useParams} from 'react-router-dom';

function EditMedicine() {
  const {medicineid} = useParams();
  const [formData, setFormData] = useState({
    Name: '',
    Price: '',
    Description: '',
    Details: '',
    Stock: '',
    Sales: '',
    Picture: '',
    Use: '',
  });

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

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
      setLoading(true);

      // Replace the URL with your API endpoint
      const response = await axios.put(`http://localhost:7000/api/edit/medicine/${medicineid}`, formData);
      console.log('Data saved:', response.data);
      // Handle success (e.g., display a success message, redirect user, etc.)
    } catch (error) {
      console.error('Error saving data:', error);
      setError('Error submitting the form. Please try again.'); // Set an appropriate error message
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Typography variant="h4" gutterBottom>
        Edit Medicine
      </Typography>
      {error && <Typography color="error">{error}</Typography>}
      <Grid container spacing={3} direction="column">
        <Grid item>
          <TextField label="Name" name="Name" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
          <TextField label="Price" name="Price" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
          <TextField label="Description" name="Description" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
          <TextField label="Details" name="Details" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
          <TextField
            label="Stock"
            name="Stock"
            type="number"
            required
            onChange={handleChange}
            fullWidth
            InputLabelProps={{ shrink: true }}
          />
        </Grid>
        <Grid item>
          <TextField label="Sales" name="Sales" type="number" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
          <TextField label="Picture" name="Picture" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
          <TextField label="Use" name="Use" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
          <Button type="submit" variant="contained" color="primary" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit'}
          </Button>
        </Grid>
      </Grid>
    </form>
  );
}

export default EditMedicine;
