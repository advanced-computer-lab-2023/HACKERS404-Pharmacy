import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AppBar, Typography, Button, Toolbar, Container, Grid, TextField } from '@mui/material';
import { AddCircleOutline, LocalPharmacy, Person,  LocalHospital } from '@mui/icons-material';
import {Link as RouterLink} from 'react-router-dom';




const image = require('./components/Background.png');

function PharmacistRegistration() {
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);


      const [formData, setFormData] = useState({
        username: '',
        name: '',
        email: '',
        password: '',
        dateOfBirth: '',
        hourlyRate: '',
        affiliation: '',
        educationalBackground: '',
       
      });

      const Login = '/';
      useEffect(() => {
        // Disable scrolling when the component mounts
        document.body.style.overflow = 'hidden';
      
        // Re-enable scrolling when the component is unmounted
        return () => {
          document.body.style.overflow = 'auto';
        };
      }, []);
       
    
    
      const handleChange = (event) => {
        const { name, type, value, files } = event.target;
        if (type === 'file') {
            setFormData(prevState => ({ ...prevState, [name]: files[0] }));
        } else {
            setFormData(prevState => ({ ...prevState, [name]: value }));
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);

        
        const data = new FormData();
        for (const key in formData) {
            if (formData[key] instanceof File || typeof formData[key] === 'string') {
                data.append(key, formData[key]);
            }
        }
        for (let [key, value] of data.entries()) {
            console.log(key, value);
        }
        try {
            console.log(data);
            const response = await axios.post('http://localhost:7000/api/pharmacist/register', data);
            console.log('Data saved:', response.data);
            setError("You have successfully registered!");
        } catch (error) {
            console.error('Error saving data:', error.response ? error.response.data : error.message);
            setError('Error saving data', error.response ? error.response.data : error.message);

        }finally {
            setLoading(false);
        }
    };

    return (
        <div >
    <Container maxWidth="sm" style={{margin: '110px auto', backgroundColor: '#f8f8f8', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)', overflowY:'auto', maxHeight:'70vh' }}>       

        <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>
            <Grid item xs={6}>
            <TextField label="Username" name="username" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
            <TextField label="Name" name="name" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
            <TextField label="Email" name="email" type="email" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
            <TextField label="Password" name="password" type="password" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
            <TextField label="Date of Birth" name="dateOfBirth" type="date" required onChange={handleChange} fullWidth InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid item xs={6}>
            <TextField label="Hourly Rate" name="hourlyRate" type="number" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
            <TextField label="Affiliation (Hospital)" name="affiliation" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
            <TextField label="Educational Background" name="educationalBackground" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
            <TextField type="file" label="ID Document" name="idDocument" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
            <TextField type="file" label="Medical License" name="medicalLicense" required onChange={handleChange} fullWidth />  
            </Grid>
            <Grid item xs={6}>
            <TextField type="file" label="Medical Degree" name="medicalDegree" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={12}>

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
                        {loading ? 'Registering...' : 'Register'}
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


        </div>
    );
    }

    export default PharmacistRegistration;
