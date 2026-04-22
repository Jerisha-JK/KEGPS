import React from "react";
import "./Business.css";
import supportImg from "../../../assets/hhh.png";

// ✅ React Icons
import { FaRocket, FaMoneyBillWave, FaChartLine, FaHandshake } from "react-icons/fa";

const features = [
  {
    title: "Startup Guidance",
    desc: "Expert mentorship to launch your business smoothly.",
    // icon: <FaRocket />,
  },
  {
    title: "Funding Access",
    desc: "Get support through loans and financial schemes.",
    // icon: <FaMoneyBillWave />,
  },
  {
    title: "Skill Development",
    desc: "Hands-on training to grow your business skills.",
    // icon: <FaChartLine />,
  },
  {
    title: "Market Linkage",
    desc: "Connect with customers and expand your reach.",
    // icon: <FaHandshake />,
  },
];

const BusinessSupport = () => {
  return (
    <section className="bs-green" id="business">
      <div className="bs-green-container">

        {/* LEFT */}
        <div className="bs-green-text">
          {/* <span className="bs-tag">Small Business Support</span> */}

          <h2>
            Empowering <span>Local Entrepreneurs</span>
          </h2>

          <p>
            We provide the right tools, training, and financial support to help
            small businesses grow sustainably and succeed in competitive markets.
          </p>

          {/* <div className="bs-buttons">
            <button className="btn-primary">Get Support</button>
            <button className="btn-outline">Learn More</button>
          </div> */}

          {/* FEATURES */}
          <div className="bs-grid">
            {features.map((item, i) => (
              <div className="bs-item" key={i}>
                <div className="bs-icon">{item.icon}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="bs-green-image">
          <img src={supportImg} alt="Business Support" />

          {/* FLOATING STATS */}
          <div className="bs-float top">
            <h3>500+</h3>
            <p>Businesses Supported</p>
          </div>

          <div className="bs-float bottom">
            <h3>₹2Cr+</h3>
            <p>Funding Enabled</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default BusinessSupport;