import React from 'react';
import './Sidebar.css';
import tips from './Tips';
import { FaCog, FaSignInAlt, FaUserPlus } from 'react-icons/fa';

function Sidebar({ onSettingsClick }) {
  return (
    <div className="sidebar">
      {/* 🔹 Auth Buttons Section */}
      <div className="sidebar-top">
        <button className="sidebar-btn">
          <FaSignInAlt /> Login
        </button>

        <button className="sidebar-btn">
          <FaUserPlus /> Sign Up
        </button>

        <button className="sidebar-btn" onClick={onSettingsClick}>
          <FaCog /> Settings
        </button>
      </div>
       <div className="daily-tip">
        <h3>🌤️ Weather Tips</h3>
        <ul className="tip-list">
          {tips.map((tip, index) => (
            <li key={index}>{tip}</li>
          ))}
        </ul>
      </div>

      {/* 🔹 History Section */}
      <div className="sidebar-history">
        <h2>History</h2>
        <ul className="history-list">
          <li>Nairobi</li>
          <li>New York</li>
          <li>London</li>
          {/* Replace with dynamic content later */}
        </ul>
      </div>
    </div>
  );
}

export default Sidebar;

