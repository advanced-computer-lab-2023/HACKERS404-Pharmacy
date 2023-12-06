import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AppBar, Typography, Button, Toolbar, Container } from '@mui/material';
import { AddCircleOutline, LocalPharmacy, Person,  LocalHospital } from '@mui/icons-material';
import {Link as RouterLink} from 'react-router-dom';
const image = require('./Background.png');

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    
    
    const navigate = useNavigate(); 

   // Add this to the top of your Login component
useEffect(() => {
    // Disable scrolling when the component mounts
    document.body.style.overflow = 'hidden';
  
    // Re-enable scrolling when the component is unmounted
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);
   
    const handleLogin = async (event) => {
        event.preventDefault(); 
    
        if (!username || !password) {
            setError('Username and password are required');
            return;
        }
    
        setLoading(true);
        setError(null);
    
        try {
            const response = await axios.post('http://localhost:7000/api/login', { username, password },{ withCredentials: true });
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
        <div style={{
            position: 'absolute',
            top: '64px',
            left: 0,
            height: '100%',
            width: '100%',
            backgroundImage: `url(${image})`, // Replace with the actual path to your image
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundColor: '#f8f8f8',
        }}>
            <AppBar style={{ backgroundColor: '#0066ff' }}>
                <Toolbar>
                    <Button color="inherit" startIcon={<LocalPharmacy />}  style={{ flexGrow: 1,fontSize: '18px',  marginRight: 820 }}>
                        Virtual Pharmacy
                    </Button>
                    <Button color="inherit" startIcon={<LocalHospital />} component={RouterLink} to="/register-pharmacist"  
                    onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                    onMouseOut={(e) => e.currentTarget.style.color = ''}>
                        Register Pharmacist
                    </Button>
                    <Button color="inherit" startIcon={<Person />} component={RouterLink} to="/register-patient"
                    onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                    onMouseOut={(e) => e.currentTarget.style.color = ''}>
                        Register Patient 
                    </Button>
                </Toolbar>
            </AppBar>
            <Container maxWidth="sm" style={{ marginLeft: 40, marginTop: 50, backgroundColor: '#f8f8f8', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>       
                 <form onSubmit={handleLogin}>
                 <label htmlFor="username" style={{ fontSize: '20px', color: '#333' }}>Username</label>
                    <br></br>
                    <input 
                        type="text" 
                        id="username"
                        placeholder="Username" 
                        value={username} 
                        onChange={(e) => setUsername(e.target.value)} 
                        required
                        style={{ marginBottom: '20px', padding: '10px', fontSize: '16px', width: '100%', borderRadius: '4px' }}
                    />
                    <br></br>
                    <label htmlFor="password" style={{ fontSize: '20px', color: '#333' }}>Password</label>
                    <br></br>
                    <input 
                        type="password" 
                        id="password"
                        placeholder="Password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        required
                        style={{ marginBottom: '20px', padding: '10px', fontSize: '16px', width: '100%', borderRadius: '4px' }}
                    />
                    <br></br>
                    <button 
                        type="submit" 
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
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                    </form>
                     <p style={{ marginTop: '20px', fontSize: '20px', color: '#66a3ff' }}>  {/* You can adjust the style as you see fit */}
                     <RouterLink 
                         to="/ForgotPassword" 
                         style={{  color: '#0066ff' }}
                         onMouseOver={(e) => e.currentTarget.style.color = 'darkblue'}
                         onMouseOut={(e) => e.currentTarget.style.color = '#0066ff'}
                     >
                         Forgot password?
                     </RouterLink>
                     </p>

                     {error && 
                         <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>
                             {error}
                         </p>
                     }
               </Container>
            
           
        </div>
    );
}

export default Login;