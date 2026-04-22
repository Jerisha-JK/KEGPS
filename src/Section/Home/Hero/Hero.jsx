import React, { useEffect } from "react";
import "./Hero.css";
import heroImg from "../../../assets/logo.png";
import AOS from "aos";
import "aos/dist/aos.css";
import { useNavigate } from "react-router";

const Hero = () => {
  const navigate = useNavigate()
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="hero" id="hero">

      
    {/* 🌾 VILLAGE THEME FLOATING OBJECTS */}
  <div className="hero-bg">
    <span className="v-shape leaf"></span>
    <span className="v-shape leaf2"></span>

    <span className="v-shape thread"></span>
    <span className="v-shape thread2"></span>

    <span className="v-shape grain"></span>

    <span className="v-shape sun"></span>
  </div>

 

  
      <div className="hero-container">
        {/* LEFT TEXT */}
        <div className="hero-text" data-aos="fade-right">
          <h1>
            Build Your <span>Future</span> <br />
            with Skills & Support
          </h1>
          <p>
            Join our cooperative society to learn skills, start your own business, 
            and achieve financial independence with community support.
          </p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() =>document.getElementById("cta").scrollIntoView({behavior:"smooth"}) }>Get Started</button>
            <button className="btn-outline" onClick={() =>document.getElementById("service").scrollIntoView({behavior:"smooth"}) }>Explore Us</button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hero-image" data-aos="fade-left">
          <img src={heroImg} alt="hero" />
        </div>
      </div>

  
    </section>
  );
};

export default Hero;