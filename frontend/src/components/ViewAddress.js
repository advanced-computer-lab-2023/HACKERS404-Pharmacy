import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button, Container, Typography, List, ListItem, ListItemText } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';

function ViewAddress() {
    const { userid } = useParams();
    const [addresses, setAddresses] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchAddresses();
    }, [userid]);

    const fetchAddresses = async () => {
        try {
            const response = await axios.get(`http://localhost:7000/api/address/getAddresses`, {
                params: { userData: userid }
            });
            setAddresses(response.data);
        } catch (error) {
            console.error("Error fetching addresses:", error);
        }
    };

    const handleSetCurrentAddress = async (selectedAddress) => {
        try {
            // API call to set the selected address as currentAddress
            await axios.post(`http://localhost:7000/api/address/setCurrentAddress`, {
                userData: userid,
                currentAddress: selectedAddress
            });
            alert(`Address "${selectedAddress}" set as current address.`); // Notification for user
            fetchAddresses(); // Refresh address list
        } catch (error) {
            console.error("Error setting current address:", error);
        }
    };

    const handleNavigateChangeAddress = () => {
        navigate(`/${userid}/AddAddress`);
    };

    return (
        <Container component="main" maxWidth="xs">
            <Typography component="h1" variant="h5">Your Addresses</Typography>
            <List>
                {addresses.map((address, index) => (
                    <ListItem 
                        button 
                        key={index} 
                        onClick={() => handleSetCurrentAddress(address)}
                    >
                        <ListItemText primary={address} />
                    </ListItem>
                ))}
            </List>
            <Button variant="contained" color="primary" onClick={handleNavigateChangeAddress}>
                ADD Address
            </Button>
        </Container>
    );
}

export default ViewAddress;
