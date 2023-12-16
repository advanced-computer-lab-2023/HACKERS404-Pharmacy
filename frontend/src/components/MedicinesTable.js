import React, { useEffect, useState } from 'react';
import axios from 'axios';
import image from './Medicine.jpg';
import Cookies from 'js-cookie';
import {useParams } from 'react-router-dom';
import { Link } from 'react-router-dom'; 
import { Link as RouterLink } from 'react-router-dom';
import { AddCircleOutline, Person, LocalHospital,PersonSearch,ExitToApp ,AddShoppingCart } from '@mui/icons-material';
import { AppBar, Toolbar, Button, Grid, Paper, List, ListItem, ListItemButton, ListItemText, Container } from '@mui/material'; // Import Material-UI components


const MedicinesTable = () => {
  const {patientid} = useParams();
  const [medicines, setMedicines] = useState([]);
  const [error, setError] = useState(null);
  const [filteredMedicines, setFilteredMedicines] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [medicineToShow, setMedicineToShow] = useState(null);
  // const [medicinePictureUrl, setMedicinePictureUrl] = useState('/Users/youssefossama/Desktop/semester 7/ACL/ACL Project/HACKERS404-Pharmacy/pharmacy/public/paracetamolpic.png');
  const [medicinePictureUrl, setMedicinePictureUrl] = useState(image);
  const {userid,  patientID } = useParams();
  const AdminDashboard = `/PatientDashboard/${patientID}`;
  const PatientDashboard = `/patient-dashboard/${userid}/${patientid}`;
  const Medicine = `/patient-dashboard/${userid}/${patientid}/medicine`;
  const Cart = `/patient-dashboard/${userid}/${patientid}/cart`;
  const OrderTable = `/patient-dashboard/${userid}/${patientid}/order`;
  const ChangeMyPassword = `/patient-dashboard/${userid}/${patientid}/chnageMyPassword`;




  useEffect(() => {
    const fetchMedicines = async () => {
      try {
        const response = await axios.get('http://localhost:7000/api/Patient/Medicine', { withCredentials: true });
        setMedicines(response.data);
      } catch (err) {
        setError('Error fetching medicines data');
        console.error(err);
      }
    };

    fetchMedicines();
  }, []);

  const handleSearch = () => {
    const filtered = medicines.filter((medicine) => medicine.Name && medicine.Name.includes(searchText));
    setFilteredMedicines(filtered);
  };

  const handleSearchUse = () => {
    const filtered = medicines.filter((medicine) => medicine.Use && medicine.Use.includes(searchText));
    setFilteredMedicines(filtered);
  };

  const handleViewAll = () => {
    setFilteredMedicines(medicines);
    setMedicineToShow(null);
    setMedicinePictureUrl(null);
  };

  const handleShowMedicine = (medicine) => {
    setMedicineToShow(medicine);
    setMedicinePictureUrl(medicinePictureUrl);
  };
  const handleAddToCart = async (medicine, patientid) => {
    try {
      const response = await axios.post(
        'http://localhost:7000/api/patient/cart/add',
        { 
          name: medicine.Name,
          price: medicine.Price,
          description: medicine.Description,
          details: medicine.Details,
          stock: medicine.Stock,
          sales: medicine.Sales,
          picture: "pic of med 1",
          use: medicine.Use,
          amount: 1,
          patientid: patientid,
        },
        { withCredentials: true }
      );
  
      // Provide feedback to the user based on the server response
      console.log('Server Response:', response.data);
      console.log('Medicine added to cart successfully!');
    } catch (err) {
      // Handle errors and provide user-friendly messages
      console.error('Error adding medicine to cart:', err);
      console.log('Failed to add medicine to cart. Please try again.');
    }
  };
  



  return (
    <div style={{ textAlign: 'center' }}>
      <AppBar style={{ backgroundColor: '#0066ff' }}>
      <Toolbar>
        <Button
          color="inherit"
          startIcon={<PersonSearch />}
          style={{ fontSize: '18px', marginRight: 900 }}
        >
        Patient Information
        </Button>

        <Button
          color= "inherit"
          style={{ marginLeft: 250 }}
          startIcon={<ExitToApp />}
          component={RouterLink}
          to={AdminDashboard}
          onMouseOver={(e) => e.currentTarget.style.color = 'white'}
          onMouseOut={(e) => e.currentTarget.style.color = ''}
        >
          Back
        </Button>
      </Toolbar>
    </AppBar>
    <Grid container spacing={12}>
            <Grid item xs={3}>
                  <Paper style={{ backgroundColor: '#f7fcfe' , color: 'black', marginTop: '110px', marginLeft: '100px'}}>
                    <List> 
                    <ListItem style={{color: 'white',fontFamily: 'Arial, sans-serif' }} >
                       <ListItemButton  style={{backgroundColor: '#000000'}}>
                          <ListItemText primary="Navigate" />
                        </ListItemButton>              
                      </ListItem>   
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={PatientDashboard}>
                        <ListItemButton>
                          <ListItemText primary="Dashboard" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={Medicine}>
                        <ListItemButton>
                          <ListItemText primary="Medicine" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={Cart}>
                        <ListItemButton>
                          <ListItemText primary="Cart" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={OrderTable}>
                        <ListItemButton>
                          <ListItemText primary="Order" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }}  component={RouterLink} to={ChangeMyPassword}>
                        <ListItemButton style={{backgroundColor: '#56cdf1'}}>
                          <ListItemText primary="Change Password" />
                        </ListItemButton>
                      </ListItem>
                    </List>
                  </Paper>
                
              </Grid>
    <div style={{ textAlign: 'center', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', marginTop: '130px', marginLeft: '20px' }}>
      <div style={{ backgroundColor: '#f7fcfe', padding: '20px', borderRadius: '10px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>
        <h1>Medicines Information</h1>
        {error && <p>{error}</p>}
        <input
          id="SearchText"
          type="text"
          className="text-box-nice"
          name="firstname"
          value={searchText}
          style={{ textAlign: 'center' }}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <button className="button-nice" id="SearchButton" type="button" onClick={handleSearchUse}>
          Search by use
        </button>
        <button className="button-nice" id="AllButton" type="button" onClick={handleViewAll}>
          View All
        </button>
        <Link to="/patient-dashboard/medicine/add">
          <button className="button-nice">Add Medicine</button>
        </Link>

        <table className='table-3d-effect' style={{ textAlign: 'center', marginTop: '20px' }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Description</th>
              <th>Use</th>
              <th>Picture</th>
              <th>Edit</th>
              <th>Show</th>
            </tr>
          </thead>
          <tbody>
            {filteredMedicines.map((medicine) => (
              <tr key={medicine._id}>
                <td style={{ color: 'black' }}>{medicine.Name}</td>
                <td style={{ color: 'black' }}>{medicine.Price}</td>
                <td style={{ color: 'black' }}>{medicine.Description}</td>
                <td style={{ color: 'black' }}>{medicine.Use}</td>
                <td>
                  <img src={image} alt={`Picture of ${medicine.Name}`} width="100" height="100" />
                </td>
                <td>
                  <Link to={`/patient-dashboard/medicine/edit/${medicine._id}`} className='pretty-link'>edit</Link>
                </td>
                <td>
                  <button className="button-nice" id="AllButton" type="button" onClick={() => handleShowMedicine(medicine)}>
                    show
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {medicineToShow && (
          <div>
            <h1>Medicine Details</h1>
            <p>Name: {medicineToShow.Name}</p>
            <p>Price: {medicineToShow.Price}</p>
            <p>Stock: {medicineToShow.Stock}</p>
            <p>Sales: {medicineToShow.Sales}</p>
            <p>Description: {medicineToShow.Description}</p>
            <p>Use: {medicineToShow.use}</p>
            <img src={image} alt={`Picture of ${medicineToShow.Name}`} width="300" height="300" />
          </div>
        )}
      </div>
    </div>
    </Grid>
    </div>
  );
        };


export default MedicinesTable;
