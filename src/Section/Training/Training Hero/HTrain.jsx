import React, { useEffect } from "react";
import "./HTrain.css";
import { FaChalkboardTeacher, FaUsers, FaCertificate } from "react-icons/fa";
import { useNavigate } from "react-router";
import Aos from "aos";

const TrainingHero = () => {

  const navigate = useNavigate()
  useEffect(() => {
    Aos.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="training-hero">

      {/* LEFT CONTENT */}
      <div className="training-left">
        <h1>
          Build Skills That <span>Drive Growth</span>
        </h1>

        <p>
          Empower your team with industry-focused training programs designed
          to enhance performance, leadership, and business success.
        </p>

        <div className="training-buttons">
          <button className="btn-primary" onClick={() =>document.getElementById("courses").scrollIntoView({behavior:"smooth"}) }>Explore Courses</button>
          <button className="btn-outline" onClick={() => navigate("/contact")}>Enquiry us</button>
        </div>

        {/* STATS */}
        {/* <div className="training-stats">
          <div>
            <h3>500+</h3>
            <p>Sessions</p>
          </div>
          <div>
            <h3>10K+</h3>
            <p>Professionals</p>
          </div>
          <div>
            <h3>120+</h3>
            <p>Workshops</p>
          </div>
        </div> */}
      </div>

      {/* RIGHT VISUAL */}
      <div className="training-right">

        <div className="floating-card card-1">
          <FaChalkboardTeacher />
          <p>Expert Trainers</p>
        </div>

        <div className="floating-card card-2">
          <FaUsers />
          <p>Team Learning</p>
        </div>

        <div className="floating-card card-3">
          <FaCertificate />
          <p>Certified Programs</p>
        </div>

        {/* GLOW BACKGROUND */}
        <div className="hero-glow"></div>
      </div>

    </section>
  );
};

export default TrainingHero;