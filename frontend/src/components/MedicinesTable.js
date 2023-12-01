import React, { useEffect, useState } from 'react';
import axios from 'axios';
import image from './Medicine.jpg';
import Cookies from 'js-cookie';


const MedicinesTable = () => {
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

      <button id="SearchButton" type="button" onClick={handleSearchUse}>
        Search by use
      </button>
      <button id="SearchButton" type="button" onClick={handleSearch}>
        Search
      </button>
      <button id="AllButton" type="button" onClick={handleViewAll}>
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
                <img src = {image} alt="Picture of paracetamol 500mg tablet" width="100" height="100" />
              </td>
              <td>{medicine.Use}</td>

              <td>
                <button onClick={() => handleShowMedicine(medicine)}>Show</button>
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
          <img src={image} alt="Picture of paracetamol 500mg tablet" width="300" height="300" />
        </div>
      )}
    </div>
  );
};

export default MedicinesTable;