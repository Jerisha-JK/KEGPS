import React, { useState } from "react";
import "./Faq.css";

const faqData = [
  {
    question: "How will this community help me with government schemes?",
    answer:
      "Our team guides you step-by-step, from understanding the scheme to applying with proper documents."
  },
  {
    question: "Do I need prior knowledge to apply for schemes?",
    answer:
      "No, you don’t need prior knowledge. We explain everything in simple terms and support you throughout the process."
  },
  {
    question: "What kind of schemes can I apply for?",
    answer:
      "You can apply for business, farming, self-employment, and women-focused government schemes."
  },
  {
    question: "Will you help in filling application forms?",
    answer:
      "Yes, we assist in filling forms, preparing documents, and submitting applications correctly."
  },
  {
    question: "Who can join this community?",
    answer:
      "Anyone from rural areas including unemployed individuals, farmers, women, trainers, and volunteers can join."
  },
  {
    question: "Is there support after applying for a scheme?",
    answer:
      "Yes, we guide you even after applying, including follow-ups and next steps."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">

      <div className="faq-header">
        <h2>FAQ</h2>
        {/* <p>Get answers to common questions about schemes and support.</p> */}
      </div>

      <div className="faq-container">
        {faqData.map((item, index) => (
          <div
            className={`faq-item ${activeIndex === index ? "active" : ""}`}
            key={index}
            onClick={() => toggle(index)}
          >
            <div className="faq-question">
              <h3>{item.question}</h3>
              <span>{activeIndex === index ? "-" : "+"}</span>
            </div>

            <div className="faq-answer">
              <p>{item.answer}</p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default FAQ;