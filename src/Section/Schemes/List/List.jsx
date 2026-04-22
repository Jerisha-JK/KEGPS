import React from "react";
import "./List.css";

const schemes = [
  {
    title: "PMEGP (Prime Minister Employment Generation Programme)",
    desc: "Supports individuals to start small businesses in rural areas.",
    benefit: "Loan subsidy up to 35%",
    eligibility: "18+ years, basic education",
  },
  {
    title: "NRLM (National Rural Livelihood Mission)",
    desc: "Helps women self-help groups improve income and livelihoods.",
    benefit: "Financial assistance + skill training",
    eligibility: "Rural women groups",
  },
  {
    title: "PMFME (Food Processing Scheme)",
    desc: "Encourages small food processing businesses.",
    benefit: "35% subsidy on project cost",
    eligibility: "Individuals / SHGs / FPOs",
  },
  {
    title: "Kisan Credit Card (KCC)",
    desc: "Provides credit support for farming activities.",
    benefit: "Low-interest loans",
    eligibility: "Farmers",
  },
  {
    title: "Dairy Entrepreneurship Scheme",
    desc: "Promotes dairy farming and milk production.",
    benefit: "Subsidy for dairy setup",
    eligibility: "Farmers / Entrepreneurs",
  },
  {
    title: "Mudra Loan Scheme",
    desc: "Provides financial support for small businesses.",
    benefit: "Loan up to ₹10 lakh",
    eligibility: "Small business owners",
  }
];

const SchemesList = () => {
  return (
    <section className="schemes-list">

      <div className="schemes-header">
        <h2>Available Government Schemes</h2>
        <p>
          These schemes can help improve income, support businesses,
          and strengthen rural livelihoods.
        </p>
      </div>

      <div className="schemes-table">
        {schemes.map((item, index) => (
          <div className="scheme-row" key={index}>

            {/* LEFT */}
            <div className="scheme-title">
              <h3>{item.title}</h3>
            </div>

            {/* RIGHT */}
            <div className="scheme-details">
              <p className="desc">{item.desc}</p>

              <p><strong>Benefit:</strong> {item.benefit}</p>
              <p><strong>Eligibility:</strong> {item.eligibility}</p>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
};

export default SchemesList;