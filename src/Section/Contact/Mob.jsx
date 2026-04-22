import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./Mob.css";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Mob = () => {
  const location = useLocation();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });

  const [errors, setErrors] = useState({});

  /* ✅ AUTO-FILL FROM PREVIOUS PAGE */
  useEffect(() => {
    if (location.state) {
      setFormData((prev) => ({
        ...prev,
        name: location.state.name || "",
        phone: location.state.phone || "",
        email: location.state.email || "",
        message: location.state.message || ""
      }));
    }
  }, [location.state]);

  /* INPUT HANDLER */
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  /* VALIDATION */
  const validate = () => {
    let newErrors = {};

    const nameRegex = /^[A-Za-z ]{3,}$/;
    const phoneRegex = /^[6-9]\d{9}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameRegex.test(formData.name)) {
      newErrors.name = "Enter valid name";
    }

    if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "Enter valid phone number";
    }

    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Enter valid email";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message cannot be empty";
    }

    return newErrors;
  };

  /* ✅ WHATSAPP SUBMIT */
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const msg = `Hello, I have an enquiry:

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Enquiry About: ${formData.message}`;

    const whatsappURL = `https://wa.me/919384223102?text=${encodeURIComponent(msg)}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <section className="contact-section">

      <div className="contact-container">

        {/* LEFT INFO */}
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>
            Have questions? Reach out to us and we will guide you.
          </p>

          <div className="info-box">
            <FaMapMarkerAlt className="icon" />
            <div>
              <h4>Location</h4>
              <p>1/3 Near Annai Hospital <br />Karungal</p>
              
            </div>
          </div>

          <div className="info-box">
            <FaPhoneAlt className="icon" />
            <div>
              <h4>Phone</h4>
              <p>+91 9384223102</p>
            </div>
          </div>

          <div className="info-box">
            <FaEnvelope className="icon" />
            <div>
              <h4>Email</h4>
              <p>kdegpsociety@gmail.com</p>
            </div>
          </div>
        </div>

        {/* FORM */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Send Message</h3>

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
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <span className="error">{errors.email}</span>}

          <textarea
            name="message"
            placeholder="Tell us your query"
            value={formData.message}
            onChange={handleChange}
          ></textarea>
          {errors.message && <span className="error">{errors.message}</span>}

          <button type="submit">Enquire Now</button>
        </form>

      </div>

    </section>
  );
};

export default Mob;