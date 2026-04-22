import React from "react";
import "./Footer.css";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

import { MdPhoneIphone } from "react-icons/md";
import { IoIosMail } from "react-icons/io";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        {/* About */}
        <div className="footer-about">
          <h3>Kanyakumari Essential Good Producers Society</h3>
          <p>
            Dedicated to uplifting communities through sustainable practices,
            skill development, and entrepreneurship.
          </p>
        </div>

        {/* Links */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            {/* <li>
              <a href="/about">About</a>
            </li> */}
            <li>
              <a href="/services">Services</a>
            </li>
            <li>
              <a href="/training">Training</a>
            </li>
            <li>
              <a href="/schemes">Schemes</a>
            </li>
           
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h4>Contact</h4>
          <p className="contact-item">
            <IoIosMail /> <span>kdegpsociety@gmail.com</span>
          </p>
          <p className="contact-item">
            <MdPhoneIphone /> <span>+91 9384223102</span>
          </p>
        </div>

        {/* <div className="footer-social">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a href="#">
              <FaFacebookF />
            </a>
            <a href="#">
              <FaXTwitter />
            </a>
            <a href="#">
              <FaInstagram />
            </a>
            <a href="#">
              <FaLinkedinIn />
            </a>
          </div>
        </div> */}
      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Kanyakumari Essential Goods Producers Society. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
