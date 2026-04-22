import React, { useState } from "react";
import "./Join.css";

const Join = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    village: "",
    role: "",
    experience: "",
    availability: "",
    skillLevel: "",
    message: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  /* ✅ VALIDATION */
  const validate = () => {
    let newErrors = {};

    const nameRegex = /^[A-Za-z ]{3,}$/;
    const phoneRegex = /^[6-9]\d{9}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameRegex.test(formData.name)) {
      newErrors.name = "Enter valid name (min 3 letters)";
    }

    if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "Enter valid 10-digit phone number";
    }

    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Enter valid email";
    }

    if (!formData.role) {
      newErrors.role = "Select your role";
    }

    /* ✅ CONDITIONAL VALIDATION */
    if (formData.role === "Trainer" && !formData.experience) {
      newErrors.experience = "Enter your experience";
    }

    if (formData.role === "Volunteer") {
      if (!formData.availability) {
        newErrors.availability = "Select availability";
      }
      if (!formData.skillLevel) {
        newErrors.skillLevel = "Select your skill level";
      }
    }

    return newErrors;
  };

  /* ✅ SUBMIT */
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const message = `Hello, I would like to join your community:

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Village: ${formData.village}
Role: ${formData.role}
Experience: ${formData.experience}
Availability: ${formData.availability}
Skill Level: ${formData.skillLevel}
Message: ${formData.message}`;

    const whatsappURL = `https://wa.me/919384223102?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <section className="enroll-section" id ="join">
      <div className="enroll-container">

        {/* LEFT */}
        <div className="enroll-info">
          <h2>Join Our Community</h2>
          <p>Be part of a growing network focused on skills, learning, and development.</p>
        </div>

        {/* FORM */}
        <form className="enroll-form" onSubmit={handleSubmit}>
          <h3>Join Now</h3>

          {/* NAME */}
          <input name="name" placeholder="Full Name" onChange={handleChange} />
          {errors.name && <span className="error">{errors.name}</span>}

          {/* PHONE */}
          <input name="phone" placeholder="Phone Number" onChange={handleChange} />
          {errors.phone && <span className="error">{errors.phone}</span>}

          {/* EMAIL */}
          <input name="email" placeholder="Email Address" onChange={handleChange} />
          {errors.email && <span className="error">{errors.email}</span>}

          {/* VILLAGE */}
          <input name="village" placeholder="Village Name" onChange={handleChange} />

          {/* ROLE */}
          <select name="role" onChange={handleChange}>
            <option value="">Select Role</option>
            <option>Unemployed Person</option>
            <option>Trainer</option>
            <option>Volunteer</option>
          </select>
          {errors.role && <span className="error">{errors.role}</span>}

          {/* 🔥 TRAINER FIELD */}
          {formData.role === "Trainer" && (
            <>
              <input
                name="experience"
                placeholder="Your Experience (e.g., 5 years tailoring)"
                onChange={handleChange}
              />
              {errors.experience && <span className="error">{errors.experience}</span>}
            </>
          )}

          {/* 🔥 VOLUNTEER FIELDS */}
          {/* {formData.role === "Volunteer" && (
            <>
              <select name="availability" onChange={handleChange}>
                <option value="">Availability</option>
                <option>Full Time</option>
                <option>Part Time</option>
                <option>Weekends</option>
              </select>
              {errors.availability && <span className="error">{errors.availability}</span>}

              <select name="skillLevel" onChange={handleChange}>
                <option value="">Skill Level</option>
                <option>Need Training</option>
                <option>Have Some Knowledge</option>
                <option>Experienced (Can Help Others)</option>
              </select>
              {errors.skillLevel && <span className="error">{errors.skillLevel}</span>}
            </>
          )} */}

          {/* MESSAGE */}
          <textarea name="message" placeholder="Enter the field you're interested in" onChange={handleChange}></textarea>

          <button type="submit">Join Now</button>
        </form>

      </div>
    </section>
  );
};

export default Join;