import { AppBar, Typography, Button, Toolbar, Container } from '@mui/material';
import { AddCircleOutline, Accessibility } from '@mui/icons-material';
import {Link as RouterLink, useParams} from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';



function PharmacistDashboard() {
    const {userid} = useParams();
    const navigate = useNavigate(); 

    const Medicine = `/pharmacist-dashboard/medicine`;
    const ChangeMyPassword = `/pharmacist-dashboard/${userid}/chnageMyPassword`;

    const Login = `/`;

    const handleLogout = async (event) => {
        event.preventDefault(); 

        await axios.get('http://localhost:8000/api/logout');
        
        // Clear the token from sessionStorage
        sessionStorage.removeItem('jwt');
        navigate('/');

    }
    
    return (
        <div>
            <AppBar>
                <Toolbar>
                
                    <Button onClick={handleLogout}  variant="h1" style={{ flexGrow: 1, marginRight: 1200 }} component={RouterLink} to={Login}>
                        Logout
                    </Button>
               
                    <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to={Medicine}>
                        View Medicine
                    </Button>

                    <Button color="inherit" style={{  marginLeft: 40 }} startIcon={<AddCircleOutline />} component={RouterLink} to={ChangeMyPassword}>
                        Change Password
                    </Button>
                  


                    
                </Toolbar>
            </AppBar>
            <Container style={{ marginTop: '2em', backgroundColor: '#f8f8f8', padding: '2em', borderRadius: '8px' }}>
                
            </Container>
        </div>
    );
}

export default PharmacistDashboard;
