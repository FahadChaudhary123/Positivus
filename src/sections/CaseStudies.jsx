import React, { useState } from "react";
import "../global/CaseStudies.css";

function CaseStudies() {
  const [current, setCurrent] = useState(0);

  const cases = [
    {
      text: "For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.",
    },
    {
      text: "For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.",
    },
    {
      text: "For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.",
    },
  ];

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % cases.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? cases.length - 1 : prev - 1
    );
  };

  return (
    <section className="case-section">
      {/* Header */}
      <div className="case-header">
        <span className="case-badge">Case Studies</span>
        <p className="case-subtitle">
          Explore Real-Life Examples of Our Proven Digital Marketing
          Success through Our Case Studies
        </p>
      </div>

      {/* Desktop Layout */}
      <div className="case-box desktop-view">
        {cases.map((item, index) => (
          <React.Fragment key={index}>
            <div className="case-card">
              <p>{item.text}</p>
              <a href="#" className="case-link">
                Learn more →
              </a>
            </div>

            {index !== cases.length - 1 && (
              <div className="divider"></div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Mobile / Tablet Carousel */}
      <div className="case-carousel mobile-view">
        <button className="carousel-btn left" onClick={prevSlide}>
          ‹
        </button>

        <div className="carousel-track">
          <div
            className="carousel-inner"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {cases.map((item, index) => (
              <div className="carousel-card" key={index}>
                <p>{item.text}</p>
                <a href="#" className="case-link">
                  Learn more →
                </a>
              </div>
            ))}
          </div>
        </div>

        <button className="carousel-btn right" onClick={nextSlide}>
          ›
        </button>
      </div>
    </section>
  );
}

export default CaseStudies;
