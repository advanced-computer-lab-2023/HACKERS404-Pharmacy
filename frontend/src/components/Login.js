import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AppBar, Typography, Button, Toolbar, Container } from '@mui/material';
import { AddCircleOutline, LocalPharmacy } from '@mui/icons-material';
import {Link as RouterLink} from 'react-router-dom';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    
    
    const navigate = useNavigate(); 

    
   
    const handleLogin = async (event) => {
        event.preventDefault(); 
    
        if (!username || !password) {
            setError('Username and password are required');
            return;
        }
    
        setLoading(true);
        setError(null);
    
        try {
            const response = await axios.post('http://localhost:8000/api/login', { username, password },{ withCredentials: true });
            console.log('Server Response:', response.data);
                if (response.data.message === 'Login successful') {
                // Set an item in session storage
                sessionStorage.setItem('jwt', response.data.token);
                // Get the item from session storage
                const token = sessionStorage.getItem('jwt');                
                console.log('Token:', token);
                const Id = response.data.ID;
                const userid = response.data.userId;                
                switch(response.data.userType) {
                    case 'Admin':
                        navigate(`/admin-dashboard/${userid}`);
                        break;
                    case 'Pharmacist':
                        navigate(`/pharmacist-dashboard/${userid}`);
                        break;
                    case 'Patient':
                        navigate(`/patient-dashboard/${userid}/${Id}`);
                        break;
                    default:
                        console.error('Unknown user type');
                }
            } else if(response.data.message === 'Your application to join the platform is pending') {
                setError(response.data.message);
            }else{
                setError(response.data.message);

            }
        } catch (error) {
            console.error('Login error', error);
            setError('An error occurred during login. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <AppBar>
                <Toolbar>
                    <Typography variant="h6" style={{ flexGrow: 1 }}>
                        Login
                    </Typography>
                    <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to="/register-pharmacist">
                        Register Pharmacist
                    </Button>
                    <Button color="inherit" startIcon={<LocalPharmacy />} component={RouterLink} to="/register-patient">
                        Register Patient 
                    </Button>
                </Toolbar>
            </AppBar>
            <Container style={{ marginTop: '2em', backgroundColor: '#f8f8f8', padding: '2em', borderRadius: '8px' }}>
                <form onSubmit={handleLogin}>
                    <label htmlFor="username">Username</label>
                    <input 
                        type="text" 
                        id="username"
                        placeholder="Username" 
                        value={username} 
                        onChange={(e) => setUsername(e.target.value)} 
                        required
                    />
                    <label htmlFor="password">Password</label>
                    <input 
                        type="password" 
                        id="password"
                        placeholder="Password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        required
                    />
                    <button type="submit" disabled={loading}>
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                    </form>
                     <p style={{ marginTop: '10px' }}>  {/* You can adjust the style as you see fit */}
                     <RouterLink to="/ForgotPassword">Forgot password?</RouterLink>
                     </p>
                
               
               </Container>
            
            {error && <p>{error}</p>}
        </div>
    );
}

export default Login;