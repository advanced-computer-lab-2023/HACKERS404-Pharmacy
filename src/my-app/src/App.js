import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link as RouterLink } from 'react-router-dom';
import PatientRegistration from './PatientRegistration';
import PharmacistRegistration from './PharmacistRegistration';
import { AppBar, Toolbar, Typography, Button, Container } from '@mui/material';
import { AddCircleOutline, LocalPharmacy } from '@mui/icons-material';
function App() {
  return (
    <Router>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" style={{ flexGrow: 1 }}>
            Virtual Pharmacy
          </Typography>
          <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to="/register-patient">
            Register Patient
          </Button>
          <Button color="inherit" startIcon={<LocalPharmacy />} component={RouterLink} to="/register-pharmacist">
            Register Pharmacist
          </Button>
        </Toolbar>
      </AppBar>
      <Container style={{ marginTop: '2em', backgroundColor: '#f8f8f8', padding: '2em', borderRadius: '8px' }}>
        <Routes>
          <Route path="/register-patient" element={<PatientRegistration />} />
          <Route path="/register-pharmacist" element={<PharmacistRegistration />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
