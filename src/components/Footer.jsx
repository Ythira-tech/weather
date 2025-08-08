// src/components/Footer.jsx
import React from 'react';
import '../App.css'; // Optional: if you want separate styling

const Footer = () => {
  return (
    <footer className="footer">
      <p>
        🌍 Weather data provided by <a href="https://openweathermap.org" target="_blank" rel="noreferrer">OpenWeatherMap</a>
      </p>
      <p>
        © 2025 <a href="https://github.com/your-github" target="_blank" rel="noreferrer">Ythira</a> | <a href="#">+25457189764</a>
      </p>
    </footer>
  );
};

export default Footer;
