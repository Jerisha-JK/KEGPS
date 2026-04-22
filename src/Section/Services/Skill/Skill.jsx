import React from "react";
import "./Skill.css";
import heroImg from "../../../assets/hero1.png"; // replace with your image

const SkillHero = () => {
  return (
    <section className="skill-hero">
      <div className="skill-hero-container">
        {/* LEFT CONTENT */}
        <div className="skill-hero-text">
          {/* <span className="badge">🚀 Skill Development Program</span> */}

          <h1>
            Empower Your Future with <span>Industry Skills</span>
          </h1>

          <p>
            Join our training programs designed to equip you with real-world
            skills, hands-on experience, and career opportunities in growing
            industries.
          </p>

          <div className="hero-buttons">
            <button className="btn-primary"></button>
            <button className="btn-outline" onClick={() =>document.getElementById("business").scrollIntoView({behavior:"smooth"}) }>Explore services</button>
          </div>

          {/* STATS */}
          
        </div>

        {/* RIGHT IMAGE */}
        <div className="skill-hero-image">
          <img src={heroImg} alt="Skill Training" />
        </div>
      </div>
    </section>
  );
};

export default SkillHero;
