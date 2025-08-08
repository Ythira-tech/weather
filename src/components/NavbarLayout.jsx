// src/components/NavbarLayout.jsx
import React from 'react';
import Sidebar from './Sidebar';
import '../App.css';
import './NavbarLayout.css'; // Optional: if you want separate styling for NavbarLayout

const NavbarLayout = ({ children }) => {
  return (
    <div className="app">
      <Sidebar />
      <div className="main-content">
        {children}
        </div>
    </div>
  );
};

export default NavbarLayout;

