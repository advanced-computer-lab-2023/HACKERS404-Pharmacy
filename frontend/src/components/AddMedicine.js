import React, { useState } from 'react';
import axios from 'axios';
import './MedicineTable.css' ;
import { Link as RouterLink } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { AddCircleOutline, Person, LocalHospital,PersonSearch,ExitToApp ,AddShoppingCart } from '@mui/icons-material';
import { AppBar, Toolbar, Button, Grid, Paper, List, ListItem, ListItemButton, ListItemText, Container, TextField } from '@mui/material'; // Import Material-UI components



function AddMedicine() {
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
  const {userid, pharmacistid } = useParams();
  const Medicine = `/pharmacist-dashboard/medicine`;
  const ChangeMyPassword = `/pharmacist-dashboard/${userid}/${pharmacistid}/chnageMyPassword`;
  const PharmacistDashboard = `/pharmacist-dashboard/${userid}/${pharmacistid}`;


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
      const response = await axios.post('http://localhost:7000/api/add/medicine', formData);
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
    <div >
      <AppBar style={{ backgroundColor: '#0066ff' }}>
      <Toolbar>
        <Button
          color="inherit"
          startIcon={<PersonSearch />}
          style={{ fontSize: '18px', marginRight: 900 }}
        >
        Add Medicine
        </Button>

        <Button
          color= "inherit"
          style={{ marginLeft: 250 }}
          startIcon={<ExitToApp />}
          component={RouterLink}
          to={Medicine}
          onMouseOver={(e) => e.currentTarget.style.color = 'white'}
          onMouseOut={(e) => e.currentTarget.style.color = ''}
        >
          Back
        </Button>
      </Toolbar>
    </AppBar>
      <Grid container spacing={2}>
      
    <Grid item xs={3}>
                  <Paper style={{ backgroundColor: '#f7fcfe' , color: 'black', marginTop: '100px', marginLeft: '10px'}}>
                    <List> 
                    <ListItem style={{color: 'white',fontFamily: 'Arial, sans-serif' }} >
                       <ListItemButton  style={{backgroundColor: '#000000'}}>
                          <ListItemText primary="Navigate" />
                        </ListItemButton>              
                      </ListItem>   
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={PharmacistDashboard}>
                        <ListItemButton>
                          <ListItemText primary="Dashboard" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={Medicine}>
                        <ListItemButton>
                          <ListItemText primary="Medicine" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }}  component={RouterLink} to={ChangeMyPassword}>
                        <ListItemButton >
                          <ListItemText primary="Change Password" />
                        </ListItemButton>
                      </ListItem>
                    </List>
                  </Paper>
                
              </Grid>
 <Container maxWidth="sm" style={{ backgroundColor: '#f8f8f8', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)', marginTop:'115px', }}>       

   <form onSubmit={handleSubmit}>
     <Grid container spacing={3}>
       <Grid item xs={6}>
         <TextField label="Name" name="Name" required onChange={handleChange} fullWidth />
       </Grid>
       {/* Other input fields similarly */}
       <Grid item xs={6}>
         <TextField label="Price" name="Price" type='number' required onChange={handleChange} fullWidth />
       </Grid>
       <Grid item xs={6}>
         <TextField label="Description" name="Description" required onChange={handleChange} fullWidth />
       </Grid>
       <Grid item xs={6}>
         <TextField label="Details" name="Details" required onChange={handleChange} fullWidth />
       </Grid>
       <Grid item xs={6}>
         <TextField label="Stock" name="Stock" required onChange={handleChange} fullWidth InputLabelProps={{ shrink: true }} />
       </Grid>
       <Grid item xs={6}>
         <TextField label="Sales" name="Sales" required onChange={handleChange} fullWidth InputLabelProps={{ shrink: true }} />
       </Grid>
       <Grid item xs={6}>
         <TextField label="Picture" name="Picture" type='file' required onChange={handleChange} fullWidth  />
       </Grid>
       <Grid item xs={6}>
         <TextField label="Use" name="Use" required onChange={handleChange} fullWidth  />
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
                       {loading ? 'Submitting...' : 'Submit'}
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
   </Grid>

   </div>
 );
}

export default AddMedicine;
