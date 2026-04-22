import React, { useState } from "react";
import "./TFAQ.css";

const faqData = [
  {
    question: "Who can join these training programs?",
    answer:
      "Anyone interested in learning new skills can join, including unemployed individuals, women, and rural youth."
  },
  {
    question: "Do I need prior experience to join a course?",
    answer:
      "No prior experience is required. All courses are designed for beginners as well as those with basic knowledge."
  },
  {
    question: "Are the trainings practical or theoretical?",
    answer:
      "Our training focuses mainly on practical learning so you can apply skills in real-life situations."
  },
  {
    question: "What kind of skills can I learn?",
    answer:
      "You can learn tailoring, farming techniques, small business setup, handicrafts, and more."
  },
  {
    question: "Will I get a certificate after completing the training?",
    answer:
      "Yes, participants receive a certificate after successfully completing the training program."
  },
  {
    question: "How will this training help me earn income?",
    answer:
      "The skills taught are focused on self-employment and small business opportunities to help you earn locally."
  },
  {
    question: "Can I join more than one course?",
    answer:
      "Yes, you can enroll in multiple courses based on your interest and availability."
  },
  {
    question: "Is there support after completing the training?",
    answer:
      "Yes, we guide you on how to apply your skills, start small businesses, and connect with opportunities."
  }
];

const TrainingFAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">

      <div className="faq-header">
        <h2>Training FAQs</h2>
        <p>Find answers to common questions about our training programs.</p>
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
              <span>{activeIndex === index ? "−" : "+"}</span>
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

export default TrainingFAQ;