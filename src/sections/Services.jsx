import React from "react";
import "../global/Services.css";

// Icons
import seoIcon from "../assets/services/seo.svg";
import ppcIcon from "../assets/services/ppc.svg";
import socialIcon from "../assets/services/social.svg";
import emailIcon from "../assets/services/email.svg";
import contentIcon from "../assets/services/content.svg";
import analyticsIcon from "../assets/services/analytics.svg";

const Services = () => {
  const services = [
    {
      id: 1,
      title: "Search engine optimization",
      icon: seoIcon,
      variant: "light",
    },
    {
      id: 2,
      title: "Pay-per-click advertising",
      icon: ppcIcon,
      variant: "green",
    },
    {
      id: 3,
      title: "Social Media Marketing",
      icon: socialIcon,
      variant: "dark",
    },
    {
      id: 4,
      title: "Email Marketing",
      icon: emailIcon,
      variant: "light",
    },
    {
      id: 5,
      title: "Content Creation",
      icon: contentIcon,
      variant: "green",
    },
    {
      id: 6,
      title: "Analytics and Tracking",
      icon: analyticsIcon,
      variant: "dark",
    },
  ];

  return (
    <section className="services" id="services">
      <div className="services-container">
        {/* Header */}
        <div className="services-header">
          <h2 className="services-title">
            <span>Services</span>
          </h2>

          <p className="services-subtitle">
            At our digital marketing agency, we offer a range of services to help
            businesses grow and succeed online. These services include:
          </p>
        </div>

        {/* Grid / Carousel */}
        <div className="services-carousel">
          {services.map((service) => (
            <div
              key={service.id}
              className={`service-card ${service.variant}`}
            >
              <h3 className="service-title-card">
                <span>{service.title}</span>
              </h3>

              <img
                src={service.icon}
                alt={service.title}
                className="service-icon"
              />

              <a href="#" className="service-link">
                <span>Learn more</span>
                <span className="arrow-circle">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
