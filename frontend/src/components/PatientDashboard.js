import { AppBar, Typography, Button, Toolbar, Container } from '@mui/material';
import { AddCircleOutline, Accessibility } from '@mui/icons-material';
import {Link as RouterLink, useParams} from 'react-router-dom';

function DoctorDashboard() {
    const {userid} = useParams();
    const Medicine = `/patient-dashboard/medicine`;
    const ChangeMyPassword = `/patient-dashboard/chnageMyPassword/${userid}`;

    const Login = `/`;

    
    return (
        <div>
            <AppBar>
                <Toolbar>
                    <Button  variant="h1" style={{ flexGrow: 1, marginRight: 1200 }} component={RouterLink} to={Login}>
                        Login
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

export default DoctorDashboard;
