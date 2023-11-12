import React, { useState, useEffect } from 'react';
import { AppBar, Typography, Button, Toolbar, Container, Paper, TableContainer, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';
import { AddCircleOutline } from '@mui/icons-material';
import axios from 'axios';
import {Link as RouterLink, useParams} from 'react-router-dom';
import { useNavigate } from 'react-router-dom';




function AdmenDashboard() {
    const {userid} = useParams();
    const Medicine = `/admin-dashboard/medicine`;
    const Admin = `/admin-dashboard/admin`;
    const Patient = `/admin-dashboard/patient`;
    const Pharmacist = `/admin-dashboard/pharmacist`;
    const ChangeMyPassword = `/admin-dashboard/${userid}/chnageMyPassword`;
    const navigate = useNavigate(); 



    const Login = `/`;
    const [pharmacists, setPharmacists] = useState([]);

    const handleLogout = async (event) => {
        event.preventDefault(); 

        await axios.get('http://localhost:8000/api/logout');
        
        // Clear the token from sessionStorage
        sessionStorage.removeItem('jwt');
        navigate('/');

    }

    useEffect(() => {
        const fetchUnapprovedPharmacists = async () => {
          try {
            const response = await axios.get('http://localhost:8000/api/adminstrator/unapproved-pharmacists', { withCredentials: true });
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
          .put(`http://localhost:8000/api/adminstrator/approve-pharmacist/${id}`, { withCredentials: true })
          .then((res) => {
            setPharmacists(pharmacists.filter((pharmacist) => pharmacist._id !== id));
          })
          .catch((error) => {
            console.error('Error approving pharmacist:', error);
          });
      };
    
      const handleReject = async (id) => {
        try {
          await axios.put(`http://localhost:8000/api/adminstrator/reject-pharmacist/${id}`, { withCredentials: true });
          console.log('Pharmacist rejected successfully');
          // Remove the rejected pharmacist from the pharmacists array
          setPharmacists(pharmacists.filter((pharmacist) => pharmacist._id !== id));
        } catch (error) {
          console.error('Error rejecting pharmacist:', error);
        }
      };

    return (
        <div>
            <AppBar>
                <Toolbar>
                    <Button onClick={handleLogout} variant="h1" style={{ flexGrow: 1, marginRight: 830 }} component={RouterLink} to={Login}>
                        Logout
                    </Button>
                    <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to={Medicine}>
                        view Medicine
                    </Button>
                    <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to={Admin}>
                        Admin
                    </Button>
                    <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to={Pharmacist}>
                        view Pharmacist
                    </Button>
                    <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to={Patient}>
                        view Patient
                    </Button>
                    <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to={ChangeMyPassword}>
                        Change Password
                    </Button>
                    
                  
                    
                </Toolbar>
            </AppBar>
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
}

export default AdmenDashboard;
