import React, { useState, useEffect } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import { FaBars, FaTimes } from "react-icons/fa";
import { NavLink } from "react-router";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  // ✅ Toggle with smooth transition support
  const toggleMenu = () => {
    if (!document.startViewTransition) {
      setMenuOpen(!menuOpen);
      return;
    }
    document.startViewTransition(() => setMenuOpen(!menuOpen));
  };

  // ✅ Close when clicking link
  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  // ✅ Prevent background scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  return (
    <>
      <nav className="navbar">
        <div className="container nav-container">

          {/* LOGO */}
          <div className="logo">
            <img src={logo} alt="logo" />
            <h3>Kanyakumari Essential Goods Producer Society</h3>
          </div>

          {/* NAV LINKS */}
          <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
            <li>
              <NavLink to="/" end onClick={handleLinkClick}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" onClick={handleLinkClick}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/services" onClick={handleLinkClick}>
                Services
              </NavLink>
            </li>
            <li>
              <NavLink to="/training" onClick={handleLinkClick}>
                Training
              </NavLink>
            </li>
            <li>
              <NavLink to="/schemes" onClick={handleLinkClick}>
                Schemes
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" onClick={handleLinkClick}>
                Contact
              </NavLink>
            </li>
          </ul>

          {/* HAMBURGER ICON */}
          <div className="menu-icon" onClick={toggleMenu}>
            {menuOpen ? <FaTimes /> : <FaBars />}
          </div>
        </div>
      </nav>

      {/* ✅ OVERLAY (click to close) */}
      {menuOpen && (
        <div className="mobile-overlay" onClick={toggleMenu}></div>
      )}
    </>
  );
};

export default Navbar;