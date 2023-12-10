import React, { useState, useEffect} from 'react';
import axios from 'axios';
import { AppBar, Paper, Button, Toolbar, Container, Grid, TextField,CircularProgress, ListItemButton , Drawer, List, ListItem, ListItemText } from '@mui/material';
import { AddCircleOutline, LocalPharmacy, Person,  LockReset  ,ManageAccounts } from '@mui/icons-material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import Confirmation from './Confirmation';



function ResetPassword() {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [tempToken, setTempToken] = useState('');

  const Confirmation = '/confirmation';

  const verifyOtp = async (event) => {
    event.preventDefault(); 
    try {
      const response = await axios.post('http://localhost:7000/reset-password/verify-otp', { email, otp });
      if (response.data.success) {
        setOtpVerified(true);
        setError('');
        setTempToken(response.data.tempToken); // Save the temporary token
      } else {
        setError('Invalid OTP, please try again.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred while verifying OTP.');
    }
  };

  const handlePasswordReset = async (event) => {
    event.preventDefault(); // Prevent default form submission
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    
    try {
      const response = await axios.post('http://localhost:7000/reset-password/reset-password', {
        email,
        password: newPassword,
        resetToken: tempToken,
      });
      
      if (response.data.success) {
        console.log(response.data);
        const userType = response.data.userType;
        const userid = response.data.ID;
        const Id = response.data.PatientId;
        console.log(userType);
        switch(userType) {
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
                setError('Unknown user type. Unable to navigate to the dashboard.');
        }
      } else {
        setError('Failed attempt, please try again.');
      }
    } catch (error) {
        console.error('Reset password error', error);
        setError(error.response?.data?.message || 'An error occurred during password reset. Please try again.');
    }
  };
  

  return (
   <div>

        <AppBar style={{ backgroundColor: '#0066ff' }}>
            <Toolbar>
                <Button color="inherit" startIcon={<LockReset />}  style={{ flexGrow: 1,fontSize: '18px',  marginRight: 1050 }}>
                    Reset Password
                </Button>
                <Button
                  color= "inherit"
                  style={{ marginLeft: 130 }}
                  startIcon={<AddCircleOutline />}
                  component={RouterLink}
                  to={Confirmation}
                  onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                  onMouseOut={(e) => e.currentTarget.style.color = ''}
                >
                  Back
                </Button>
            </Toolbar>
        </AppBar>

        <Container maxWidth="sm" style={{ margin: '110px auto',backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>       
                {!otpVerified ? (<form onSubmit={verifyOtp}>
                    <Grid container spacing={3} direction="column">
                      <Grid item>
                        
                        <label htmlFor="email" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif'  }}>Email:</label>
                        <br>
                        </br>
                        <TextField label="Enter your Email" value={email}    id="email"  type="email" required onChange={(e) => setEmail(e.target.value)} fullWidth />

                      
                      </Grid>

                      <Grid item>
                        
                        <label htmlFor="text" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif'  }}>Verfication Code</label>
                        <br>
                        </br>
                        <TextField label="Enter OTP" value={otp}     type="text" required onChange={(e) => setOtp(e.target.value)} fullWidth />

                      
                      </Grid>
                      
                      <Grid item>
                        

                        <button 
                        type="submit" 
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
                        Verify OTP
                    </button>
                      </Grid>
                    </Grid>
                  </form>):(

                        <form onSubmit={handlePasswordReset}>
                        <Grid container spacing={3} direction="column">
                          <Grid item>
                            
                            <label htmlFor="password" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif'  }}>New Password:</label>
                            <br>
                            </br>
                            <TextField label="Enter new password" value={newPassword}      type="password" required onChange={(e) => setNewPassword(e.target.value)} fullWidth />

                          
                          </Grid>
                          <Grid item>
                            
                            <label htmlFor="password" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif'  }}>New Password:</label>
                            <br>
                            </br>
                            <TextField label="Confirm New Password" value={confirmPassword}      type="password" required onChange={(e) => setConfirmPassword(e.target.value)} fullWidth />

                          
                          </Grid>
                          
                          <Grid item>
                            

                            <button 
                            type="submit" 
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
                            Reset Password
                        </button>
                          </Grid>
                        </Grid>
                        </form>

                  )}
                  
                  
                  <div>
                    {error && <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>{error}</p>}
                  </div>
                </Container>


    
          </div>
  );
}

export default ResetPassword;
