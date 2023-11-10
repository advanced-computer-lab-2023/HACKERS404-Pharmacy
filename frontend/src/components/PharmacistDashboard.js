import { AppBar, Typography, Button, Toolbar, Container } from '@mui/material';
import { AddCircleOutline, Accessibility } from '@mui/icons-material';
import {Link as RouterLink, useParams} from 'react-router-dom';
import axios from 'axios';


function PharmacistDashboard() {
    const {userid} = useParams();
    const Medicine = `/pharmacist-dashboard/medicine`;
    const ChangeMyPassword = `/pharmacist-dashboard/chnageMyPassword/${userid}`;

    const Login = `/`;

    const handleLogout = async (event) => {
        event.preventDefault(); 

        const response = await axios.get('http://localhost:8000/api/logout');
         
      
    }
    
    return (
        <div>
            <AppBar>
                <Toolbar>
                <form onSubmit={handleLogout}>
                    <Button  variant="h1" style={{ flexGrow: 1, marginRight: 1200 }} component={RouterLink} to={Login}>
                        Logout
                    </Button>
                </form>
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
