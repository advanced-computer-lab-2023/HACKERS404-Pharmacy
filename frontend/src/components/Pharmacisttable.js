import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Pharmacisttable = () => {
  const [pharmacists, setPharmacists] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPharmacists = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/adminstrator/Pharmacist', { withCredentials: true });
        setPharmacists(response.data);
      } catch (err) {
        setError('Error fetching pharmacist data');
        console.error(err);
      }
    };

    fetchPharmacists();
  }, []);

  const handleDeletePharmacist = async (pharmacistId) => {
    try {
      await axios.delete(`http://localhost:7000/api/adminstrator/removePharmacist/${pharmacistId}`, { withCredentials: true });
      setPharmacists(pharmacists.filter((pharmacist) => pharmacist._id !== pharmacistId));
    } catch (err) {
      console.error(err);
    }
  };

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
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {pharmacists.map((pharmacist) => (
            <tr key={pharmacist._id}>
              <td>{pharmacist.username}</td>
              <td>{pharmacist.name}</td>
              <td>{pharmacist.email}</td>
              <td>{pharmacist.dateOfBirth}</td>
              <td>{pharmacist.hourlyRate}</td>
              <td>{pharmacist.affiliation}</td>
              <td>{pharmacist.educationalBackground}</td>
              <td>
                <button onClick={() => handleDeletePharmacist(pharmacist._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Pharmacisttable;
