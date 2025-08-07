import React from "react";
import "../style/Skills.css";
import daimondImg from "../assets/daimond.png";
import eduImg from "../assets/edu.png";
import htrImg from "../assets/htr.png";

const Skills = () => {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        {/* Left Section */}
        <div className="skills-left">
          <p className="section-tag">My Skills</p>
          <h2 className="skills-heading">
            Why Hire Me For Your <span>Next Project?</span>
          </h2>
          <p className="skills-description">
            I’m specialist in UI/UX Design. My passion is designing & solving problems
            through user experience and research.
          </p>
          <button className="hire-btn">Hire Me</button>
        </div>

        {/* Right Section */}
        <div className="skills-right">
          <div className="skill-card">
            <img src={daimondImg} alt="Visual Design" className="skill-icon" />
            <h4>Visual Design</h4>
            <p>Create user interface design with unique & modern ideas</p>
          </div>

          <div className="skill-card">
            <img src={eduImg} alt="UX Research" className="skill-icon" />
            <h4>UX Research</h4>
            <p>Create digital user products with updated ideas</p>
          </div>

          <div className="skill-card">
            <img src={htrImg} alt="Design Prototype" className="skill-icon" />
            <h4>Design Prototype</h4>
            <p>Create advance design prototype with Figma apps</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
