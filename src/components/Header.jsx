import React from 'react';
import '../style/Header.css';
import portfolio from '../assets/port.png'; 

const Header = () => {
  return (
    <header className="header">
      <div className="logo-section">
        <img src={portfolio} alt="Logo" className="logo" />
        
      </div>

      <nav className="nav-links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#portfolio">Portfolio</a>
        <a href="#testimonial">Testimonial</a>
      </nav>

      <button className="download-cv">Download CV</button>
    </header>
  );
}

export default Header;
