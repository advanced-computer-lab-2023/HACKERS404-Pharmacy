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
                        navigate(`/pharmacist-dashboard/${userid}/${Id}`);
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
        <div >
            <Container maxWidth="sm" style={{ margin: '150px auto', backgroundColor: '#f8f8f8', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>       
                 <form onSubmit={handleLogin}>
                 <label htmlFor="username" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif' }}>Username</label>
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
                    <label htmlFor="password" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif' }}>Password</label>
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