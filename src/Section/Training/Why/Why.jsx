import React from "react";
import "./Why.css";
import {
  FaHandsHelping,
  FaChalkboardTeacher,
  FaTools,
  FaCertificate,
  FaUsers,
  FaLeaf
} from "react-icons/fa";

const features = [
  {
    icon: <FaHandsHelping />,
    title: "Skill-Based Training",
    desc: "Focused programs designed to build practical skills for real-world work."
  },
  {
    icon: <FaChalkboardTeacher />,
    title: "Experienced Trainers",
    desc: "Learn from skilled trainers with hands-on industry experience."
  },
  {
    icon: <FaTools />,
    title: "Practical Learning",
    desc: "Training includes real-life practice to ensure better understanding."
  },
  {
    icon: <FaCertificate />,
    title: "Recognized Certification",
    desc: "Receive certification after successfully completing the training."
  },
  {
    icon: <FaUsers />,
    title: "Community Growth",
    desc: "Grow together with others and build strong local networks."
  },
  {
    icon: <FaLeaf />,
    title: "Village-Oriented Programs",
    desc: "Courses tailored for rural lifestyle and sustainable income opportunities."
  }
];

const WhyChoose = () => {
  return (
    <section className="why-section">

      <div className="why-header">
        <h2>Why Choose Our Training</h2>
        <p>
          We are committed to empowering rural communities with practical
          skills and opportunities for a better future.
        </p>
      </div>

      <div className="why-container">
        {features.map((item, index) => (
          <div className="why-card" key={index}>
            <div className="why-icon">{item.icon}</div>

            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>

    </section>
  );
};

export default WhyChoose;