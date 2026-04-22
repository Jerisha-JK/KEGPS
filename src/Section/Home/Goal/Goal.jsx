import React, { useEffect } from "react";
import "./Goal.css";
import { FaHandsHelping, FaRocket, FaUsers, FaLeaf } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const goals = [
  {
    title: "Empower Individuals",
    desc: "Provide skill training and resources for self-reliance and sustainable income.",
    icon: <FaHandsHelping />,
  },
  {
    title: "Support Entrepreneurship",
    desc: "Enable small business creation through guidance, mentorship, and financial support.",
    icon: <FaRocket />,
  },
  {
    title: "Strengthen Communities",
    desc: "Foster collaboration, shared growth, and social welfare initiatives.",
    icon: <FaUsers />,
  },
  {
    title: "Promote Sustainability",
    desc: "Encourage eco-friendly practices and local resource optimization.",
    icon: <FaLeaf />,
  },
];

const GoalSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="goal-section">
      <div className="goal-header" data-aos="fade-down">
        <h2>Our Goal</h2>
        <p>
          At Kanyakumari Essential Good Producers Society, we strive to empower
          individuals, foster communities, and promote sustainable growth.
        </p>
      </div>

      <div className="goal-grid">
        {goals.map((goal, index) => (
          <div
            className="goal-card"
            key={index}
            data-aos="fade-up"
            data-aos-delay={index * 150}
          >
            <div className="goal-icon">{goal.icon}</div>
            <h3>{goal.title}</h3>
            <p>{goal.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default GoalSection;