import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Patienttable = () => {
  const [Patient, setPatient] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/adminstrator/Patient', { withCredentials: true });
        setPatient(response.data);
      } catch (err) {
        setError('Error fetching Patient data');
        console.error(err);
      }
    };

    fetchPatient();
  }, []);

  return (
    <div>
      <h1>Patient Information</h1>
      {error && <p>{error}</p>}
      <table>
        <thead>
          <tr>
            <th>Username</th>
            <th>Name</th>
            <th>Email</th>
            <th>Date Of Birth</th>
            <th>Gender</th>
            <th>MobileNumber</th>
            <th>Emergency Contact Name</th>
            <th>Emergency Contact Number</th>
            <th>Emergency Contact Relation</th>



          </tr>
        </thead>
        <tbody>
          {Patient.map((Patient) => (
            <tr key={Patient._id}>
              <td>{Patient.username}</td>
              <td>{Patient.name}</td>
              <td>{Patient.email}</td>
              <td>{Patient.dateOfBirth}</td>
              <td>{Patient.gender}</td>
              <td>{Patient.mobileNumber}</td>
              <td>{Patient.emergencyContactName}</td>
              <td>{Patient.emergencyContactNumber}</td>
              <td>{Patient.emergencyContactRelation}</td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Patienttable;