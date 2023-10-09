import React, { useEffect, useState } from 'react';
import axios from 'axios';

const MedicinesTable = () => {
  const [medicines, setMedicines] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMedicines = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/adminstrator/Medicine');
        setMedicines(response.data);
      } catch (err) {
        setError('Error fetching medicines data');
        console.error(err);
      }
    };

    fetchMedicines();
  }, []);

  return (
    <div>
      <h1>Medicines Information</h1>
      {error && <p>{error}</p>}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Description</th>
            <th>Stock</th>
            <th>Sales</th>
            {/* Add other relevant headers */}
          </tr>
        </thead>
        <tbody>
          {medicines.map((medicine) => (
            <tr key={medicine._id}>
              <td>{medicine.Name}</td>
              <td>{medicine.Price}</td>
              <td>{medicine.Description}</td>
              <td>{medicine.Stock}</td>
              <td>{medicine.Sales}</td>
              {/* Add other relevant data cells */}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MedicinesTable;