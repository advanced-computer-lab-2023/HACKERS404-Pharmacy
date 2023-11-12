import { AppBar, Typography, Button, Toolbar, Container } from '@mui/material';
import { AddCircleOutline, Accessibility } from '@mui/icons-material';
import {Link as RouterLink, useParams} from 'react-router-dom';

function AdmenDashboard() {
    const {userid} = useParams();
    const Medicine = `/admin-dashboard/medicine`;
    const Admin = `/admin-dashboard/admin`;
    const Patient = `/admin-dashboard/patient`;
    const Pharmacist = `/admin-dashboard/pharmacist`;
    const ChangeMyPassword = `/admin-dashboard/chnageMyPassword/${userid}`;

    const Login = `/`;

    
    return (
        <div>
            <AppBar>
                <Toolbar>
                    <Button  variant="h1" style={{ flexGrow: 1, marginRight: 830 }} component={RouterLink} to={Login}>
                        Login
                    </Button>
                    <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to={Medicine}>
                        view Medicine
                    </Button>
                    <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to={Admin}>
                        Admin
                    </Button>
                    <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to={Pharmacist}>
                        view Pharmacist
                    </Button>
                    <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to={Patient}>
                        view Patient
                    </Button>
                    <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to={ChangeMyPassword}>
                        Change Password
                    </Button>
                    
                  
                    
                </Toolbar>
            </AppBar>
            <Container style={{ marginTop: '2em', backgroundColor: '#f8f8f8', padding: '2em', borderRadius: '8px' }}>
                
            </Container>
        </div>
    );
}

export default AdmenDashboard;
