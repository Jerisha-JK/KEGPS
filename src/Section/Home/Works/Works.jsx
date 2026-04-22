import React, { useEffect, useState } from "react";
import "./Works.css";

const steps = [
  {
    title: "Identify & Connect",
    desc: "We actively reach out to unemployed individuals, assess their skills and potential, and connect them with our cooperative network to ensure they have access to opportunities, mentorship, and guidance tailored to their needs."
  },
  {
    title: "Skill Training",
    desc: "Through structured workshops, hands-on practice, and mentorship programs, we equip members with practical skills in areas such as craftsmanship, entrepreneurship, digital literacy, and more, empowering them to succeed in their chosen fields."
  },
  {
    title: "Start Business",
    desc: "We provide comprehensive support to help members launch small businesses, including access to microloans, legal guidance, operational planning, and ongoing mentorship to ensure sustainable growth and profitability."
  },
  {
    title: "Community Building",
    desc: "Our cooperative fosters a strong community of members who share knowledge, resources, and encouragement, creating a collaborative environment that promotes mutual growth, resilience, and social support."
  },
  {
    title: "Marketing Support",
    desc: "Members receive guidance on branding, product packaging, online presence, and distribution channels. We help them reach local and wider markets effectively, maximizing visibility and customer engagement."
  },
  {
    title: "Welfare Schemes",
    desc: "Beyond skill and business support, we ensure members’ well-being through medical aid, educational support for families, scholarships for youth, and financial assistance during emergencies, creating a holistic support system."
  },
];

const HowItWorks = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const items = document.querySelectorAll(".timeline-item");

      items.forEach((item, index) => {
        const rect = item.getBoundingClientRect();

        if (rect.top < window.innerHeight / 2) {
          setActiveIndex(index);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="timeline-section">
      <h2 className="timeline-title">How It Works</h2>

      <div className="timeline">
        {steps.map((step, index) => (
          <div
            className={`timeline-item ${
              index <= activeIndex ? "active" : ""
            }`}
            key={index}
          >
            <div className="timeline-circle">{index + 1}</div>

            <div className="timeline-content">
              <h3>{step.title}</h3><br />
              <p>{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;