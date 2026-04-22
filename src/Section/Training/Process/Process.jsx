import React from "react";
import "./Process.css";
import { FaUserEdit, FaChalkboardTeacher, FaTools, FaCertificate } from "react-icons/fa";

const steps = [
  {
    icon: <FaUserEdit />,
    title: "Enroll",
    desc: "Fill the simple enrollment form and choose your course."
  },
  {
    icon: <FaChalkboardTeacher />,
    title: "Attend Training",
    desc: "Learn from experienced trainers with practical sessions."
  },
  {
    icon: <FaTools />,
    title: "Practice & Apply",
    desc: "Get hands-on experience to build real-world skills."
  },
  {
    icon: <FaCertificate />,
    title: "Start Your Work",
    desc: "Begin your own business or apply your skills for income."
  }
];

const Process = () => {
  return (
    <section className="process-section">

      <div className="process-header">
        <h2>How Our Training Works</h2>
        <p>Simple steps to start your journey towards self-employment.</p>
      </div>

      <div className="process-container">
        {steps.map((step, index) => (
          <div
            className={`process-step ${index % 2 === 0 ? "left" : "right"}`}
            key={index}
          >
            <div className="step-icon">{step.icon}</div>

            <div className="step-content">
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Process;