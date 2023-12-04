    import React, { useState } from 'react';
    import axios from 'axios';
    import { Button, TextField, Container } from '@mui/material';
    import { useParams } from 'react-router-dom';

    function AddAddress() {
        const [newAddress, setNewAddress] = useState('');
        const { userid } = useParams();


        const handleAddAddress = async () => {
            try {
                console.log('userid:', userid); // Log the userid for debugging
                const response = await axios.post(`http://localhost:7000/api/address/addAddress`, {
                    userData: userid,
                    newAddress
                
                });
                setNewAddress('');
                console.log('Address added:', response.data);
            } catch (error) {
                console.error("Error adding new address:", error.response ? error.response.data : error.message);
            }
        };
        
        

        return (
            <Container>
                <TextField
                    label="New Address"
                    value={newAddress}
                    onChange={(e) => setNewAddress(e.target.value)}
                    fullWidth
                    margin="normal"
                />
                <Button 
                    onClick={handleAddAddress} 
                    variant="contained" 
                    color="primary">
                    Add Address
                </Button>
            </Container>
        );
    }

    export default AddAddress;
