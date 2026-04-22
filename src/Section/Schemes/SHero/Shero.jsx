import React from "react";
import "./Shero.css";
import heroImg from "../../../assets/hhero.gif";

const SchemesHero = () => {
  return (
    <section className="schemes-hero">

      <div className="schemes-container">

        {/* LEFT */}
        <div className="schemes-text">
          <h1>
            Get Help to Access <br />
            <span>Government Schemes</span>
          </h1>

          <p>
            Join our community and get step-by-step guidance to apply for
            government schemes. We help you understand eligibility,
            documentation, and the complete application process.
          </p>

          <div className="schemes-buttons">
            <button className="primary-btn" onClick={() =>document.getElementById("cta").scrollIntoView({behavior:"smooth"}) }>Become a Member</button>
            {/* <button className="secondary-btn">Learn More</button> */}
          </div>
        </div>

        {/* RIGHT */}
        <div className="schemes-visual">

          <img src={heroImg} alt="schemes support" />

          {/* FLOATING SUPPORT CARDS */}
          <div className="scheme-card card1">
            <h4>Guidance</h4>
            <p>Step-by-step support</p>
          </div>

          <div className="scheme-card card2">
            <h4>Eligibility Help</h4>
            <p>Know what you qualify for</p>
          </div>

          <div className="scheme-card card3">
            <h4>Application Support</h4>
            <p>We assist in applying</p>
          </div>

        </div>

      </div>

    </section>
  );
};

export default SchemesHero;