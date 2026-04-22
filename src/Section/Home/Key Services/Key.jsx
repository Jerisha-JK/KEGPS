import React from "react";
import "./Key.css";
import { FaTools, FaLightbulb, FaHandshake, FaChartLine } from "react-icons/fa";

const services = [
  {
    icon: <FaTools />,
    title: "Skill Development",
    desc: "Hands-on training to build practical skills and empower individuals.",
  },
  {
    icon: <FaLightbulb />,
    title: "Entrepreneurship Support",
    desc: "Guidance and resources to start and grow your own business.",
  },
  {
    icon: <FaHandshake />,
    title: "Community Networking",
    desc: "Connect with local producers, trainers, and partners.",
  },
  {
    icon: <FaChartLine />,
    title: "Marketing & Growth",
    desc: "Promote products effectively to expand reach and revenue.",
  },
];

const KeyServices = () => {
  return (
    <section className="services-section" id="service">
      <h2 className="services-title">Our Key Services</h2>
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <div className="service-icon">{service.icon}</div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-desc">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default KeyServices;