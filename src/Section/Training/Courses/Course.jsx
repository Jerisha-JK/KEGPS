import React, { useState, useRef } from "react";
import "./Course.css";
import C1 from "../../../assets/Course1.jpg";
import C2 from "../../../assets/Course2.jpg";
import C3 from "../../../assets/Course3.jpg";
import C4 from "../../../assets/Course4.jpg";
import C5 from "../../../assets/Course5.jpg";
import C6 from "../../../assets/Course6.jpg";
import C7 from "../../../assets/Course7.jpg";
import C8 from "../../../assets/Course8.jpg";
import C9 from "../../../assets/Course9.jpg";
import C10 from "../../../assets/Course10.jpg";
import C11 from "../../../assets/Course11.jpg";

const coursesData = [
  { title: "Tailoring & Blouse Design", category: "Tailoring", duration: "30 Days", img: C1 },
  { title: "Boutique Setup Training", category: "Tailoring", duration: "45 Days", img: C2 },
  { title: "Organic Farming Basics", category: "Farming", duration: "25 Days", img: C3 },
  { title: "Compost & Natural Fertilizer", category: "Farming", duration: "20 Days", img: C4 },
  { title: "Dairy Farming", category: "Livestock", duration: "35 Days", img: C5 },
  { title: "Poultry Farming", category: "Livestock", duration: "15 Days", img: C6 },
  { title: "Hand Embroidery", category: "Handicrafts", duration: "20 Days", img: C7 },
  { title: "Small Grocery Shop Setup", category: "Small Business", duration: "18 Days", img: C8 },
  { title: "Tea Stall Business Training", category: "Small Business", duration: "12 Days", img: C9 },
  { title: "Home-based Food Business", category: "Small Business", duration: "22 Days", img: C10 },
  { title: "Village Bakery Setup", category: "Small Business", duration: "25 Days", img: C11 }
];

const tabs = ["All", "Tailoring", "Farming", "Livestock", "Handicrafts", "Small Business"];

const Courses = () => {
  const [activeTab, setActiveTab] = useState("All");
  const sliderRef = useRef();

  /* ✅ MODAL STATE */
  const [showModal, setShowModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("");

  /* ✅ FORM STATE */
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    village: "",
    message: ""
  });

  const [errors, setErrors] = useState({});

  /* FILTER */
  const filteredCourses =
    activeTab === "All"
      ? coursesData
      : coursesData.filter((c) => c.category === activeTab);

  /* SCROLL */
  const scrollLeft = () => sliderRef.current.scrollBy({ left: -300, behavior: "smooth" });
  const scrollRight = () => sliderRef.current.scrollBy({ left: 300, behavior: "smooth" });

  /* HANDLE INPUT */
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  /* ✅ REGEX VALIDATION */
  const validate = () => {
    let newErrors = {};

    const nameRegex = /^[A-Za-z ]{3,}$/;
    const phoneRegex = /^[6-9]\d{9}$/;
    const villageRegex = /^[A-Za-z ]{3,}$/;

    if (!nameRegex.test(formData.name)) {
      newErrors.name = "Enter valid name (min 3 letters)";
    }

    if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "Enter valid 10-digit phone number";
    }

    if (!villageRegex.test(formData.village)) {
      newErrors.village = "Enter valid village name";
    }

    return newErrors;
  };

  /* ✅ SUBMIT (WHATSAPP) */
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const message = `Hello, I want to enroll:

Name: ${formData.name}
Phone: ${formData.phone}
Village: ${formData.village}
Course: ${selectedCourse}
Message: ${formData.message}`;

    const whatsappURL = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

    /* RESET */
    setShowModal(false);
    setFormData({ name: "", phone: "", village: "", message: "" });
    setErrors({});
  };

  return (
    <section className="courses-section" id="courses">

      <div className="courses-header">
        <h2>Skills to transform your livelihood</h2>
        <p>Practical training for rural self-employment.</p>
      </div>

      {/* TABS */}
      <div className="course-tabs">
        {tabs.map((tab, i) => (
          <span
            key={i}
            className={activeTab === tab ? "active" : ""}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </span>
        ))}
      </div>

      {/* SLIDER */}
      <div className="slider-wrapper">
        <button className="arrow left" onClick={scrollLeft}>‹</button>

        <div className="courses-slider" ref={sliderRef}>
          {filteredCourses.map((course, index) => (
            <div className="course-card" key={index}>
              <img src={course.img} alt={course.title} />

              <div className="course-content">
                <h3>{course.title}</h3>
                <div className="duration">⏱ {course.duration}</div>

                <button
                  className="enroll-btn"
                  onClick={() => {
                    setSelectedCourse(course.title);
                    setShowModal(true);
                  }}
                >
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <button className="arrow right" onClick={scrollRight}>›</button>
      </div>

      {/* ✅ MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">

            <button className="close-btn" onClick={() => setShowModal(false)}>×</button>

            <h2>Enroll Now</h2>

            <form className="modal-form" onSubmit={handleSubmit}>

              <input name="name" placeholder="Full Name" onChange={handleChange} />
              {errors.name && <span className="error">{errors.name}</span>}

              <input name="phone" placeholder="Phone Number" onChange={handleChange} />
              {errors.phone && <span className="error">{errors.phone}</span>}

              <input name="village" placeholder="Village Name" onChange={handleChange} />
              {errors.village && <span className="error">{errors.village}</span>}

              <input value={selectedCourse} readOnly />

              <textarea name="message" placeholder="Message (Optional)" onChange={handleChange}></textarea>

              <button type="submit">Enroll</button>

            </form>
          </div>
        </div>
      )}

    </section>
  );
};

export default Courses;