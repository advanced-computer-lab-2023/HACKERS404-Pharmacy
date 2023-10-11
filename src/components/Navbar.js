import React, { Component } from 'react';
import { Link } from 'react-router-dom';

export default class Navbar extends Component {

  render() {
    return (
      <nav className="navbar navbar-dark bg-dark navbar-expand-lg">
        <Link to="/medicine" className="navbar-brand">Medicine</Link>
        <Link to="/pharmacist" className="navbar-brand">Pharmacist</Link>
        <Link to="/patient" className="navbar-brand">Patient</Link>



      </nav>
    );
  }
}