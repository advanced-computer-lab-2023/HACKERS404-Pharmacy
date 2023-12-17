import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import { AppBar, Paper, Button, Toolbar, Container, Grid, TextField, CircularProgress, ListItemButton, Drawer, List, ListItem, ListItemText } from '@mui/material';
import { AddCircleOutline, Person, LocalHospital, PersonSearch, ExitToApp, AddShoppingCart } from '@mui/icons-material';
import '../Table.css';
import { AddTask } from '@mui/icons-material';


const Pharmacisttable = () => {
  const { userid } = useParams();

  const [pharmacists, setPharmacists] = useState([]);
  const [error, setError] = useState(null);
  const AdminDashboard = `/admin-dashboard/${userid}`;
  const Medicine = `/admin-dashboard/medicine`;
  const Pharmacist = `/admin-dashboard/pharmacist`;
  const Patient = `/admin-dashboard/patient`;
  const ChangeMyPassword = `/admin-dashboard/${userid}/chnageMyPassword`;
  const Adminstrator = '/admin-dashboard/admin';
  const ApprovePharmacist = `/admin-dashboard/${userid}/approvepharmacist`;

  useEffect(() => {
    const fetchUnapprovedPharmacists = async () => {
      try {
        const response = await axios.get('http://localhost:7000/api/adminstrator/unapproved-pharmacists', { withCredentials: true });
        console.log('Unapproved Pharmacists:', response.data);
        setPharmacists(response.data);
      } catch (error) {
        console.error('Error fetching unapproved pharmacists:', error);
      }
    };

    fetchUnapprovedPharmacists();
  }, []);

  const handleApprove = (id) => {
    axios
      .put(`http://localhost:7000/api/adminstrator/approve-pharmacist/${id}`, { withCredentials: true })
      .then((res) => {
        setPharmacists(pharmacists.filter((pharmacist) => pharmacist._id !== id));
      })
      .catch((error) => {
        console.error('Error approving pharmacist:', error);
      });
  };

  const handleReject = async (id) => {
    try {
      await axios.put(`http://localhost:7000/api/adminstrator/reject-pharmacist/${id}`, { withCredentials: true });
      console.log('Pharmacist rejected successfully');
      // Remove the rejected pharmacist from the pharmacists array
      setPharmacists(pharmacists.filter((pharmacist) => pharmacist._id !== id));
    } catch (error) {
      console.error('Error rejecting pharmacist:', error);
    }
  };

  return (
    <div>
      <AppBar style={{ backgroundColor: '#0066ff' }}>
        <Toolbar>
          <Button
            color="inherit"
            startIcon={<AddTask />}
            style={{ fontSize: '18px', marginRight: 900 }}
          >
            Approve Pharmacists
          </Button>
  
          <Button
            color="inherit"
            style={{ marginLeft: 95 }}
            startIcon={<ExitToApp />}
            component={RouterLink}
            to={AdminDashboard}
            onMouseOver={(e) => e.currentTarget.style.color = 'white'}
            onMouseOut={(e) => e.currentTarget.style.color = ''}
          >
            Back
          </Button>
        </Toolbar>
      </AppBar>
      <Grid container spacing={12}>
        <Grid item xs={3}>
          <Paper style={{ backgroundColor: '#f7fcfe', color: 'black', marginTop: '100px', marginLeft: '10px' }}>
          <List> 
                    <ListItem style={{color: 'white',fontFamily: 'Arial, sans-serif' }} >
                       <ListItemButton  style={{backgroundColor: '#000000'}}>
                          <ListItemText primary="Navigate" />
                        </ListItemButton>              
                      </ListItem>   
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={AdminDashboard}>
                        <ListItemButton>
                          <ListItemText primary="Dashboard" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={Medicine}>
                        <ListItemButton>
                          <ListItemText primary="Medicine" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={Pharmacist}>
                        <ListItemButton>
                          <ListItemText primary="Pharmacist" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={Patient}>
                        <ListItemButton>
                          <ListItemText primary="Patient" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={Adminstrator}>
                        <ListItemButton>
                          <ListItemText primary="Adminstrator" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={ApprovePharmacist}>
                        <ListItemButton style={{backgroundColor: '#56cdf1'}}>
                          <ListItemText primary="Approve Pharmacist" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }}  component={RouterLink} to={ChangeMyPassword}>
                        <ListItemButton>
                          <ListItemText primary="Change Password" />
                        </ListItemButton>
                      </ListItem>
                    </List>
          </Paper>
        </Grid>
        <Grid item xs={8.5}>
        <Container style={{ marginTop: '100px', backgroundColor: '#f7fcfe', padding: '1em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>
    <table style={{ width: '100%', tableLayout: 'auto', fontSize: '0.8em' }}>
    <thead>
      <tr>
        <th>Name</th>
        <th>Email</th>
        <th>Date Of Birth</th>
        <th>Hourly Rate</th>
        <th>Affiliation</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      {pharmacists.map((pharmacist, index) => (
        <tr key={pharmacist._id} style={{ color: '#4d8aff', backgroundColor: index % 2 === 0 ? '#f7faff' : '#e6efff' }}>
          <td>{pharmacist.name}</td>
          <td>{pharmacist.email}</td>
          <td>{pharmacist.dateOfBirth}</td> 
          <td>{pharmacist.hourlyRate}</td> 
          <td>{pharmacist.affiliation}</td>
          <td>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <button
                type="submit"
                style={{
                  cursor: 'pointer',
                  transition: 'background-color 0.3s ease',
                  alignContent: 'center',
                  backgroundColor: '#1976D2', // Blue color
                  color: 'white',
                  borderRadius: '4px',
                  padding: '10px 30px', // Adjust the padding to change the height and width of the button
                  marginRight: '5px' // Add some margin to the right
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#2196F3'} // Lighter blue on hover
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#1976D2'}
                onClick={() => handleApprove(pharmacist._id)}
              >
                Approve
              </button>

              <button
                type="submit"
                style={{
                  cursor: 'pointer',
                  transition: 'background-color 0.3s ease',
                  alignContent: 'center',
                  backgroundColor: '#f44336', // Red color
                  color: 'white',
                  borderRadius: '4px',
                  padding: '10px 30px' // Adjust the padding to change the height and width of the button
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'lightblue'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#f44336'}
                onClick={() => handleReject(pharmacist._id)}
              >
                Reject
              </button>
            </div>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</Container>
        </Grid>
      </Grid>
      {error && <p style={{ color: 'red', fontSize: '18px' }}>{error}</p>}
    </div>
  );
};

export default Pharmacisttable;