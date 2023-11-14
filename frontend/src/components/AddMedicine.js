import React, { useState } from 'react';
import axios from 'axios';
import { Button, TextField, Typography, Grid } from '@mui/material';

function AddMedicine() {
const [formData, setFormData] = useState({
    Name: '',
    Price: '',
    Description: '',
    Details: '',
    Stock: '',
    Sales: '',
    Picture: '',
    use: '',
});

const handleChange = (event) => {
    const { Name, value } = event.target;
    setFormData({
      ...formData,
      [Name]: value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      // Replace the URL with your API endpoint
      const response = await axios.post('http://localhost:8000/api/adminstrator/addMedicine', formData);
      console.log('Data saved:', response.data);
      // Handle success (e.g., display a success message, redirect user, etc.)
    } catch (error) {
      console.error('Error saving data:', error);
      // Handle error (e.g., display an error message, etc.)
    }
  };

return (
    <form onSubmit={handleSubmit}>
    <Typography variant="h4" gutterBottom>Add Medicine</Typography>
    <Grid container spacing={3} direction="column">
        <Grid item>
        <TextField label="Name" name="Name" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
        <TextField label="Price" name="Price" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
        <TextField label="Description" name="Description"  required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
        <TextField label="Details" name="Details"  required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
        <TextField label="Stock" name="stock" type="number" required onChange={handleChange} fullWidth InputLabelProps={{ shrink: true }} />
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
        <Button type="submit" variant="contained" color="primary">Submit</Button>
        </Grid>
    </Grid>
    </form>
);
}

export default AddMedicine;
