import React from "react";
import "./Loan.css";

// React Icons
import {
  FaCheckCircle,
  FaHandHoldingUsd,
  FaFileAlt,
  FaUserCheck,
} from "react-icons/fa";

const benefits = [
  "Low interest loan schemes",
  "Flexible repayment options",
  "Quick approval process",
  "Support for small businesses",
];

const eligibility = [
  "Registered member",
  "Valid ID proof",
  "Basic business plan",
  "Income stability",
];

const LoanSection = () => {
  return (
    <section className="loan-section">
      <div className="loan-container">

        {/* LEFT - BENEFITS */}
        <div className="loan-left">
          <h3>Why Choose Our Loan Support?</h3>
          <ul>
            {benefits.map((item, i) => (
              <li key={i}>
                <FaCheckCircle className="icon" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* CENTER - MAIN CARD */}
        <div className="loan-center">
          <div className="loan-card">
            <div className="loan-icon">
              <FaHandHoldingUsd />
            </div>

            <h2>Loan Assistance</h2>

            <p>
              Access financial support designed to help you start, manage,
              and grow your business with confidence.
            </p>

            <div className="loan-details">
              <div>
                <h4>Up to ₹5L</h4>
                <p>Loan Amount</p>
              </div>
              <div>
                <h4>Low Interest</h4>
                <p>Flexible Plans</p>
              </div>
            </div>

            {/* <button className="btn-primary">Apply Now</button> */}
          </div>
        </div>

        {/* RIGHT - ELIGIBILITY */}
        {/* <div className="loan-right">
          <h3>Eligibility Criteria</h3>
          <ul>
            {eligibility.map((item, i) => (
              <li key={i}>
                <FaUserCheck className="icon" />
                {item}
              </li>
            ))}
          </ul>

          <div className="loan-docs">
            <FaFileAlt />
            <p>Minimal Documentation Required</p>
          </div>
        </div> */}

      </div>
    </section>
  );
};

export default LoanSection;