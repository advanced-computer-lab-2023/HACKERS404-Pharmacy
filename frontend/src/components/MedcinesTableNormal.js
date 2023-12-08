import React, { useEffect, useState } from 'react';
import axios from 'axios';
import image from './Medicine.jpg';
import { Link } from 'react-router-dom';
import { AppBar, Typography, Button, Toolbar, Container } from '@mui/material';
import '/Users/youssefossama/Desktop/semester 7/ACL/Project/HACKERS404-Pharmacy/frontend/src/components/MedicineTable.css' ;





const MedicinesTable = () => {
  const [medicines, setMedicines] = useState([]);
  const [error, setError] = useState(null);
  const [filteredMedicines, setFilteredMedicines] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [medicineToShow, setMedicineToShow] = useState([]);
  // const [medicinePictureUrl, setMedicinePictureUrl] = useState('/Users/youssefossama/Desktop/semester 7/ACL/ACL Project/HACKERS404-Pharmacy/pharmacy/public/paracetamolpic.png');
  const [medicinePictureUrl, setMedicinePictureUrl] = useState(image);

  useEffect(() => {
    const fetchMedicines = async () => {
      try {
        const response = await axios.get('http://localhost:7000/api/adminstrator/Medicine', { withCredentials: true });
        setMedicines(response.data);
      } catch (err) {
        setError('Error fetching medicines data');
        console.error(err);
      }
    };

    fetchMedicines();
  }, []);

  const handleSearchUse = () => {
    const filtered = medicines.filter((medicine) => medicine.use && medicine.use.includes(searchText));
    setFilteredMedicines(filtered);
  };
  const handleSearchName = () => {
    const filtered = medicines.filter((medicine) => medicine.Name && medicine.Name.includes(searchText));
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

  
  return (
    <div style={{textAlign : 'center'}}>
      <h1>Medicines Information</h1>
      {error && <p>{error}</p>}
      <input
        id="SearchText"
        type="text"
        className="text-box-nice"
        name="firstname"
        value={searchText}
        style={{textAlign:'center'}}
        onChange={(e) => setSearchText(e.target.value)}
      />
       
      <button className="button-nice"id="SearchButton" type="button" onClick={handleSearchUse}>
        Search by use
      </button>
      <button className="button-nice"id="SearchButton" type="button" onClick={handleSearchName}>
        Search by name
      </button>
      <button className="button-nice"id="AllButton" type="button" onClick={handleViewAll}>
        View All
      </button>
      <Link to="/patient-dashboard/medicine/add">
        <button className="button-nice">Add Medicine</button>
      </Link>

      
      
      <table className='table-3d-effect' style={{textAlign :'center'}}>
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
              <td>{medicine.Name}</td>
              <td>{medicine.Price}</td>
              <td>{medicine.Description}</td>
              <td>{medicine.use}</td>
              <td>
                <img src={image} alt={`Picture of ${medicine.Name}`} width="100" height="100" />
              </td>
              <td>
                <Link to={"/patient-dashboard/medicine/edit/"+medicine._id} className='pretty-link'>edit</Link> 
              </td>
              <td>
              <button className="button-nice"id="AllButton" type="button" onClick={handleShowMedicine}>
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
  );
};

export default MedicinesTable;