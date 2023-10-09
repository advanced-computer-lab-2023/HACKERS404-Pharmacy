import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Patienttable = () => {
  const [Patient, setPatient] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/adminstrator/Patient');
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
            <th>username</th>
            <th>name</th>
            <th>email</th>
            <th>dateOfBirth</th>
            <th>gender</th>
            <th>mobileNumber</th>
            <th>emergencyContactName</th>
            <th>emergencyContactNumber</th>
            <th>emergencyContactRelation</th>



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