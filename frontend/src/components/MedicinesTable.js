import React, { useEffect, useState } from 'react';
import axios from 'axios';
import image from './Medicine.jpg';
import Cookies from 'js-cookie';
import {useParams } from 'react-router-dom';


const MedicinesTable = () => {
  const {patientid} = useParams();
  const [medicines, setMedicines] = useState([]);
  const [error, setError] = useState(null);
  const [filteredMedicines, setFilteredMedicines] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [medicineToShow, setMedicineToShow] = useState(null);
  // const [medicinePictureUrl, setMedicinePictureUrl] = useState('/Users/youssefossama/Desktop/semester 7/ACL/ACL Project/HACKERS404-Pharmacy/pharmacy/public/paracetamolpic.png');
  const [medicinePictureUrl, setMedicinePictureUrl] = useState(image);


  useEffect(() => {
    const fetchMedicines = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/Patient/Medicine', { withCredentials: true });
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
        'http://localhost:8000/api/patient/cart/add',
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
    <div>
      <h1>Medicines Information</h1>
      {error && <p>{error}</p>}
      <input
        id="SearchText"
        type="text"
        name="firstname"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

      <button className="search-button" type="button" onClick={handleSearchUse}>
        Search by use
      </button>
      <button className="search-button" type="button" onClick={handleSearch}>
        Search
      </button>
      <button className="view-all-button" type="button" onClick={handleViewAll}>
        View All
      </button>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Description</th>
            <th>Picture</th>
            <th>Use</th>
            <th>Show</th>
            <th>Add to Cart</th>
            {/* Add other relevant headers */}
          </tr>
        </thead>
        <tbody>
          {filteredMedicines.map((medicine) => (
            <tr key={medicine._id}>
              <td>{medicine.Name}</td>
              <td>{medicine.Price}</td>
              <td>{medicine.Description}</td>
              <td>
                <img src={image} alt={`Picture of ${medicine.Name}`} width="100" height="100" />
              </td>
              <td>{medicine.Use}</td>
              <td>
                <button onClick={() => handleShowMedicine(medicine)}>Show</button>
              </td>
              <td>
                <button onClick={() => handleAddToCart(medicine, patientid)}>Add to Cart</button>
              </td>
              {/* Add other relevant data cells */}
            </tr>
          ))}
        </tbody>
      </table>

      {medicineToShow && (
        <div>
          <h1>Medicine Details</h1>
          <p>Name: {medicineToShow.Name}</p>
          <p>Price: {medicineToShow.Price}</p>
          <p>Description: {medicineToShow.Description}</p>
          <img src={image} alt={`Picture of ${medicineToShow.Name}`} width="300" height="300" />
        </div>
      )}
    </div>
  );
};

export default MedicinesTable;