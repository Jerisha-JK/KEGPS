import React, { useEffect } from "react";
import "./About.css";
import { FaLightbulb, FaHandsHelping, FaLeaf } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const highlights = [
  {
    title: "Empowering Communities",
    desc: "We focus on skill development and sustainable practices to uplift local communities.",
    icon: <FaLightbulb />,
  },
  {
    title: "Entrepreneurship Support",
    desc: "Connecting members with cooperative networks, training, and financial assistance.",
    icon: <FaHandsHelping />,
  },
  {
    title: "Eco & Social Initiatives",
    desc: "Promoting eco-friendly practices and community-driven welfare programs.",
    icon: <FaLeaf />,
  },
];

const AboutSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="about-section">
      <div className="about-container">
        {/* LEFT SIDE TEXT */}
        <div className="about-text" data-aos="fade-right">
          <h2>About Us</h2>
          <p>
            Kanyakumari Essential Good Producers Society is dedicated to
            creating sustainable growth for communities by combining
            entrepreneurship, training, and eco-conscious initiatives.
          </p>

          <div className="about-highlights">
            {highlights.map((item, idx) => (
              <div
                className="highlight-item"
                key={idx}
                data-aos="fade-up"
                data-aos-delay={idx * 200}
              >
                <div className="highlight-number">{idx + 1}</div>
                <div className="highlight-content">
                  <div className="highlight-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE FLOATING ICONS */}
        <div className="about-visual" data-aos="fade-left">
          <div className="visual-icon large">{<FaLightbulb />}</div>
          <div className="visual-icon medium">{<FaHandsHelping />}</div>
          <div className="visual-icon small">{<FaLeaf />}</div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;