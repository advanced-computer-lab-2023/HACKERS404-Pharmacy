import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import {
  AppBar,
  Typography,
  Button,
  Toolbar,
  Container,
  TableContainer,Paper, Table, TableHead, TableRow, TableCell, TableBody
} from '@mui/material';
import { AddCircleOutline, AddTask, LocalHospital,ShoppingCartCheckout,ManageAccounts ,AddShoppingCart } from '@mui/icons-material';
import '../Table.css';


const Pharmacisttable = () => {
  const { userid } = useParams();

  const [error, setError] = useState(null);
  const AdminDashboard = `/admin-dashboard/${userid}`;
  const [pharmacists, setPharmacists] = useState([]);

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
      <div
      
    >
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
            color= "inherit"
            style={{ marginLeft: 200 }}
            startIcon={<AddCircleOutline />}
            component={RouterLink}
            to={AdminDashboard}
            onMouseOver={(e) => e.currentTarget.style.color = 'white'}
            onMouseOut={(e) => e.currentTarget.style.color = ''}
          >
            Back
          </Button>
        </Toolbar>
      </AppBar>
      {error && <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>{error}</p>}
      <Container style={{ textAlign: 'center' }}>
  <Typography variant="h3" style={{ marginTop: 20 }}>Unapproved Pharmacists</Typography>
  <TableContainer component={Paper}>
    <Table>
            <TableHead>
        <TableRow>
            <TableCell>Username</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Date of Birth</TableCell>
            <TableCell>Hourly Rate</TableCell>
            <TableCell>Affiliation</TableCell>
            <TableCell>Actions</TableCell>
        </TableRow>
        </TableHead>
            <TableBody>
        {pharmacists.map((pharmacist) => (
            <TableRow key={pharmacist._id}>
            <TableCell>{pharmacist.username}</TableCell>
            <TableCell>{pharmacist.name}</TableCell>
            <TableCell>{pharmacist.email}</TableCell>
            <TableCell>{pharmacist.dateOfBirth}</TableCell>
            <TableCell>{pharmacist.hourlyRate}</TableCell>
            <TableCell>{pharmacist.affiliation}</TableCell>
            <TableCell>
                <Button variant="contained" color="primary" onClick={() => handleApprove(pharmacist._id)}>
                Approve
                </Button>
                <Button variant="contained" color="secondary" onClick={() => handleReject(pharmacist._id)}>
                Reject
                </Button>
            </TableCell>
            </TableRow>
        ))}
        </TableBody>
    </Table>
  </TableContainer>
</Container>
    </div>
  );
};

export default Pharmacisttable;
