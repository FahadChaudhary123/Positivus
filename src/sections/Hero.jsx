import React from "react";
import "../global/Hero.css";

// Import your images
import heroImage from "../assets/hero-image.svg"; // your megaphone illustration
import amazonLogo from "../assets/amazon.svg";
import dribbbleLogo from "../assets/dribble.svg";
import hubspotLogo from "../assets/hubspot.svg";
import notionLogo from "../assets/notion.svg";
import netflixLogo from "../assets/netflix.svg";
import zoomLogo from "../assets/zoom.svg";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        {/* Left Content */}
        <div className="hero-content">
          <h1>Navigating the digital landscape for success</h1>
          <p>
            Our digital marketing agency helps businesses grow and succeed online
            through a range of services including SEO, PPC, social media marketing,
            and content creation.
          </p>
          <button className="cta-btn">Book a consultation</button>

          {/* Logos Section */}
          <div className="hero-logos-section">
            
            <div className="hero-logos">
              <img src={amazonLogo} alt="Amazon" />
              <img src={dribbbleLogo} alt="Dribbble" />
              <img src={hubspotLogo} alt="HubSpot" />
              <img src={notionLogo} alt="Notion" />
              <img src={netflixLogo} alt="Netflix" />
              <img src={zoomLogo} alt="Zoom" />
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="hero-image">
          <img src={heroImage} alt="Hero Illustration" />
        </div>
      </div>
    </section>
  );
};

export default Hero;