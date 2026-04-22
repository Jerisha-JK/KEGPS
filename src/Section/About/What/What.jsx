import React, { useEffect } from "react";
import "./What.css";
import AOS from "aos";
import "aos/dist/aos.css";

const AboutHero = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="about-hero light-theme">
      {/* Floating shapes */}
      <div className="floating-shape shape1"></div>
      <div className="floating-shape shape2"></div>
      <div className="floating-shape shape3"></div>

      <div className="about-hero-container">
        <div className="about-hero-text" data-aos="fade-up">
          <h1>About Us</h1>
          <h3>Empowering Communities Through Skills & Entrepreneurship</h3>
          <p>
            Kanyakumari Essential Good Producers Society (KEGPS) is committed
            to fostering sustainable development by providing skill training,
            supporting local businesses, and creating opportunities for growth.
            We believe in building strong communities and empowering individuals
            to achieve economic independence.
          </p>
          <button className="primary-btn" onClick={() =>document.getElementById("vision").scrollIntoView({behavior:"smooth"}) }>Learn more</button>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;