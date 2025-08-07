import React from 'react';
import '../style/Welcome.css';
import profileImage from '../assets/portper.png'; // replace with your image


const Welcome = () => {
  return (
    <section className="welcome">
      <div className="welcome-left">
        <span className="welcome-tag">Welcome</span>
        <h1>
          I have <span className="highlight">Creative</span> <br />
          <span className="highlight">Design</span> Experience
        </h1>
        <p>
          I’m Jahanvi, a creative Product Designer. I’ve been helping businesses
          solve their problems with my design for 2 years.
        </p>
        <div className="welcome-buttons">
          <button className="contact-btn">Contact Me</button>
          <button className="portfolio-btn">View Portfolio →</button>
        </div>
      </div>

      <div className="welcome-right">
        <div className="green-bg"></div>
        <div className="black-border"></div>
        <img src={profileImage} alt="Profile" className="welcome-img" />

        <div className="social-icons">
          <p>Follow me on:</p>
          
        </div>
      </div>
    </section>
  );
};

export default Welcome;
