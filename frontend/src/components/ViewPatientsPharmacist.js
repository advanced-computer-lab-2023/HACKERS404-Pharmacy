import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import { AppBar, Paper, Button, Toolbar, Container, Grid, TextField,CircularProgress, ListItemButton , Drawer, List, ListItem, ListItemText } from '@mui/material';

import { AddCircleOutline, Person, LocalHospital,PersonSearch,ManageAccounts ,AddShoppingCart } from '@mui/icons-material';
import '../Table.css';

const ViewPatientsPharmacist = () => {
    const { userid, pharmacistid } = useParams();
    return (
        <div>
            <AppBar style={{ backgroundColor: '#0066ff' }}>
                <Toolbar>
                <Button
                    color="inherit"
                    startIcon={<PersonSearch />}
                    style={{ fontSize: '18px', marginRight: 900 }}
                >
                    Patients
                </Button>

                <Button
                    color= "inherit"
                    style={{ marginLeft: 200 }}
                    startIcon={<AddCircleOutline />}
                    component={RouterLink}
                    to={`/pharmacist-dashboard/${userid}/${pharmacistid}`}
                    onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                    onMouseOut={(e) => e.currentTarget.style.color = ''}
                >
                    Back
                </Button>
                </Toolbar>
            </AppBar>
        </div>
    );
};

export default ViewPatientsPharmacist;