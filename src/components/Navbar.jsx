import { useState } from "react";
import "../global/Navbar.css";
import logo from "../assets/logo.svg";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setOpen(false); // close mobile menu after click
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <div
          className="navbar-logo"
          onClick={() => scrollToSection("home")}
        >
          <img src={logo} alt="Positivus" />
        </div>

        {/* Menu */}
        <ul className={`navbar-menu ${open ? "active" : ""}`}>
          <li onClick={() => scrollToSection("about")}>About us</li>
          <li onClick={() => scrollToSection("services")}>Services</li>
          <li onClick={() => scrollToSection("cases")}>Use Cases</li>
          <li onClick={() => scrollToSection("pricing")}>Pricing</li>
          <li onClick={() => scrollToSection("blog")}>Blog</li>

          {/* Mobile Button */}
          <li className="mobile-btn">
            <button onClick={() => scrollToSection("contact")}>
              Request a quote
            </button>
          </li>

          {/* Desktop Button */}
          <li className="desktop-btn">
            <button onClick={() => scrollToSection("contact")}>
              Request a quote
            </button>
          </li>
        </ul>

        {/* Hamburger */}
        <div
          className={`hamburger ${open ? "open" : ""}`}
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
