import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Button, TextField, Typography, Grid } from '@mui/material';
import {Link as RouterLink, useParams} from 'react-router-dom';


function EditMedicine() {
  const {MedicineID} = useParams();
  const [formData, setFormData] = useState({
    Name: '',
    Price: '',
    Description: '',
    Details: '',
    Stock: 0,
    Sales: 0,
    Picture: '',
    use: '',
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
      const response = await axios.put(`http://localhost:8000/api/administrator/updateMedicine/${MedicineID}`, formData);
      console.log('Data saved:', response.data);
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

 



  return (
    <form onSubmit={handleSubmit}>
    <Typography variant="h4" gutterBottom>Edit Medicine</Typography>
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
        <TextField label="Stock" name="Stock" type="number" required onChange={handleChange} fullWidth />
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

export default EditMedicine;
