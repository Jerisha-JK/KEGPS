import React, { useEffect } from "react";
import "./Vision.css";
import { FaEye, FaBullseye } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const VisionMission = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="vision-mission-section" id="vision">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">
          Our Vision & Mission
        </h2>

        <div className="vision-mission-content">
          <div className="vision" data-aos="fade-right">
            <FaEye className="icon" />
            <h3>Our Vision</h3>
            <p>
              To create empowered, self-reliant communities where every individual
              has access to skills, resources, and opportunities to thrive economically
              and socially, fostering sustainable growth for generations.
            </p>
          </div>

          <div className="mission" data-aos="fade-left">
            <FaBullseye className="icon" />
            <h3>Our Mission</h3>
            <p>
              To identify talent, provide hands-on skill training, facilitate entrepreneurship,
              and offer holistic support through cooperative networks, marketing guidance, and welfare programs,
              ensuring inclusive growth and long-term empowerment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;