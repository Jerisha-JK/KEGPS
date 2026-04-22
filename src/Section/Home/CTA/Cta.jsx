import React, { useEffect } from "react";
import "./Cta.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useNavigate } from "react-router";

const CTASection = () => {
   const navigate = useNavigate()
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);
  return (
    <section className="cta-section" id="cta">
      <div className="cta-container">
        <h2>Ready to Build Your Future?</h2>
        <p>
          Join Kanyakumari Essential Good Producers Society today to gain skills, start your business, and become part of a thriving community.
        </p>
        <div className="cta-buttons">
          <button className="btn-primary"  onClick={() => navigate("/join")}>Join Now</button>
          {/* <button className="btn-outline" onClick={() =>document.getElementById("hero").scrollIntoView({behavior:"smooth"}) }>Learn More</button> */}
        </div>
      </div>
    </section>
  );
};

export default CTASection;