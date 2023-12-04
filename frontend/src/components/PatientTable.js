import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Patienttable = () => {
  const [patients, setPatients] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await axios.get('http://localhost:7000/api/adminstrator/Patient', { withCredentials: true });
        setPatients(response.data);
      } catch (err) {
        setError('Error fetching Patient data');
        console.error(err);
      }
    };

    fetchPatients();
  }, []);

  const handleDeletePatient = async (patientId) => {
    try {
      await axios.delete(`http://localhost:7000/api/adminstrator/removePatient/${patientId}`, { withCredentials: true });
      setPatients(patients.filter((patient) => patient._id !== patientId));
    } catch (err) {
      console.error(err);
    }
  };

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
            <th>Emergency Contact Full Name</th>
            <th>Emergency Contact Mobile Number</th>
            <th>Emergency Contact Relation</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((patient) => (
            <tr key={patient._id}>
              <td>{patient.username}</td>
              <td>{patient.name}</td>
              <td>{patient.email}</td>
              <td>{patient.dateOfBirth}</td>
              <td>{patient.gender}</td>
              <td>{patient.mobileNumber}</td>
              <td>{patient.emergencyContactFullName}</td>
              <td>{patient.emergencyContactMobileNumber}</td>
              <td>{patient.emergencyContactRelation}</td>
              <td>
                <button onClick={() => handleDeletePatient(patient._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Patienttable;
