import React from "react";
import "./Marketing.css";

// React Icons
import { FaBullhorn, FaChartLine, FaUsers, FaGlobe } from "react-icons/fa";

const steps = [
  {
    title: "Promote",
    desc: "Launch campaigns and increase brand awareness.",
    icon: <FaBullhorn />,
  },
  {
    title: "Analyze",
    desc: "Track performance and understand your audience.",
    icon: <FaChartLine />,
  },
  {
    title: "Engage",
    desc: "Build trust and connect with customers.",
    icon: <FaUsers />,
  },
  {
    title: "Expand",
    desc: "Scale your reach and grow your business.",
    icon: <FaGlobe />,
  },
];

const MarketingSupportAlt = () => {
  return (
    <section className="ms-alt">
      <div className="ms-alt-container">

        <div className="ms-alt-header">
          {/* <span className="ms-alt-tag">Marketing Support</span> */}
          <h2>
            A Smarter Way to <span>Grow Your Business</span>
          </h2>
          <p>
            Our structured marketing approach helps businesses move from visibility
            to growth through proven strategies.
          </p>
        </div>

        {/* PROCESS FLOW */}
        <div className="ms-alt-flow">
          {steps.map((step, index) => (
            <div className="ms-step" key={index}>
              <div className="ms-icon">{step.icon}</div>
              <h4>{step.title}</h4>
              <p>{step.desc}</p>

              {/* LINE CONNECTOR */}
              {index !== steps.length - 1 && <div className="ms-line"></div>}
            </div>
          ))}
        </div>

        {/* <div className="ms-alt-btn">
          <button className="btn-primary">Register Now</button>
        </div> */}

      </div>
    </section>
  );
};

export default MarketingSupportAlt;