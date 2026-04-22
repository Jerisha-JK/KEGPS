import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./Enroll.css";

const Enroll = () => {
  const location = useLocation();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    village: "",
    course: "",
    message: ""
  });

  const [errors, setErrors] = useState({});

  /* ✅ AUTO-FILL COURSE */
  useEffect(() => {
    if (location.state?.course) {
      setFormData((prev) => ({
        ...prev,
        course: location.state.course
      }));
    }
  }, [location.state]);

  /* ✅ HANDLE INPUT */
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

    if (!formData.course) {
      newErrors.course = "Please select a course";
    }

    return newErrors;
  };

  /* ✅ SUBMIT + WHATSAPP */
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    /* 📲 WHATSAPP MESSAGE */
    const message = `Hello, I want to enroll:

Name: ${formData.name}
Phone: ${formData.phone}
Village: ${formData.village}
Course: ${formData.course}
Message: ${formData.message}`;

    const whatsappURL = `https://wa.me/919384223102?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <section className="enroll-section">
      <div className="enroll-container">

        {/* LEFT */}
        <div className="enroll-info">
          <h2>Join Free Skill Training</h2>
          <p>Empowering village communities through skill development.</p>
        </div>

        {/* FORM */}
        <form className="enroll-form" onSubmit={handleSubmit}>
          <h3>Enroll Now</h3>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <span className="error">{errors.name}</span>}

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />
          {errors.phone && <span className="error">{errors.phone}</span>}

          <input
            type="text"
            name="village"
            placeholder="Village Name"
            value={formData.village}
            onChange={handleChange}
          />
          {errors.village && <span className="error">{errors.village}</span>}

          <select
            name="course"
            value={formData.course}
            onChange={handleChange}
          >
            <option value="">Select Course</option>
            <option>Tailoring & Stitching</option>
            <option>Organic Farming</option>
            <option>Dairy Farming</option>
            <option>Poultry Farming</option>
            <option>Small Business Training</option>
          </select>
          {errors.course && <span className="error">{errors.course}</span>}

          <textarea
            name="message"
            placeholder="Message (Optional)"
            onChange={handleChange}
          />

          <button type="submit">Enroll Now</button>
        </form>

      </div>
    </section>
  );
};

export default Enroll;