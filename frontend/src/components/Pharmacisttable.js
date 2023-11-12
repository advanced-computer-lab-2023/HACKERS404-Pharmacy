import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const Pharmacisttable = () => {
  const [pharmacist, setPharmacist] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPharmacist = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/adminstrator/Pharmacist', { withCredentials: true });
        setPharmacist(response.data);
      } catch (err) {
        setError('Error fetching pharmacist data');
        console.error(err);
      }
    };

    fetchPharmacist();
  }, []);

  return (
    <div>
      <h1>Pharmacist Information</h1>
      {error && <p>{error}</p>}
      <table>
        <thead>
          <tr>
            <th>Username</th>
            <th>Name</th>
            <th>Email</th>
            <th>Date Of Birth</th>
            <th>Hourly Rate</th>
            <th>Affiliation</th>
            <th>Educational Background</th>

          </tr>
        </thead>
        <tbody>
          {pharmacist.map((pharmacist) => (
            <tr key={pharmacist._id}>
              <td>{pharmacist.username}</td>
              <td>{pharmacist.name}</td>
              <td>{pharmacist.email}</td>
              <td>{pharmacist.dateOfBirth}</td>
              <td>{pharmacist.hourlyRate}</td>
              <td>{pharmacist.affiliation}</td>
              <td>{pharmacist.educationalBackground}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Pharmacisttable;