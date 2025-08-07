// src/components/Portfolio.jsx
import React from "react";
import "../style/Portfolio.css";

const Portfolio = () => {
  return (
    <section className="portfolio-section">
      <div className="portfolio-left">
        <p className="section-tag">Portfolio</p>
        <h2>
          My Creative Works <br />
          Latest <span className="highlight">Projects</span>
        </h2>
        <p className="description">
          I have selected and mentioned here some of my latest projects to share with you.
        </p>
        <button className="portfolio-btn">Show More</button>
      </div>

      <div className="portfolio-right">
        <div className="project-card">Project 1</div>
        <div className="project-card">Project 2</div>
        <div className="project-card">Project 3</div>
      </div>
    </section>
  );
};

export default Portfolio;
