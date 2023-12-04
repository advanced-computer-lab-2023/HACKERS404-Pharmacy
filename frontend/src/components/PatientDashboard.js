import { AppBar, Typography, Button, Toolbar, Container } from '@mui/material';
import { AddCircleOutline, Accessibility } from '@mui/icons-material';
import { BrowserRouter as Router, Routes, Route, useParams, useNavigate, Link as RouterLink } from 'react-router-dom';


import axios from 'axios';

function PatientDashboard() {
    const {userid, patientid} = useParams();
    const Medicine = `/patient-dashboard/${userid}/${patientid}/medicine`;

    const Cart = `/patient-dashboard/${userid}/${patientid}/cart`;
    const OrderTable = `/patient-dashboard/${userid}/${patientid}/order`;
    const ChangeMyPassword = `/patient-dashboard/${userid}/${patientid}/chnageMyPassword`;
    
    const ViewAddress = `/patient-dashboard/${userid}/ViewAddress`;     

    const navigate = useNavigate(); 

    const Login = `/`;

    const handleLogout = async (event) => {
        event.preventDefault(); 

        await axios.get('http://localhost:7000/api/logout');
        
        sessionStorage.removeItem('jwt');
        navigate('/');

    }

    return (
        <div>
            <AppBar>
                <Toolbar>
                    <Button onClick={(handleLogout)} variant="h1" style={{  marginRight: 1000 }} component={RouterLink} to={Login}>
                        Logout
                    </Button>
                    <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to={Medicine}>
                        View Medicine
                    </Button>
                    <Button color="inherit"   style={{  marginLeft: 10 }} startIcon={<AddCircleOutline />} component={RouterLink} to={Cart}>
                        Cart
                    </Button>
                    <Button color="inherit" style={{  marginLeft: 10 }} startIcon={<AddCircleOutline />} component={RouterLink} to={OrderTable}>
                        View Order Status
                    </Button>
                    <Button color="inherit" style={{  marginLeft: 10 }} startIcon={<AddCircleOutline />} component={RouterLink} to={ChangeMyPassword}>
                        Change Password
                    </Button>
                    <Button 
                     color="inherit"   style={{ marginLeft: 10 }} startIcon={<AddCircleOutline />}  component={RouterLink} to={ViewAddress}>
                        View Address
                     </Button>

                </Toolbar>
            </AppBar>
            <Container style={{ marginTop: '2em', backgroundColor: '#f8f8f8', padding: '2em', borderRadius: '8px' }}>
                
            </Container>
        </div>
    );
}

export default PatientDashboard;
