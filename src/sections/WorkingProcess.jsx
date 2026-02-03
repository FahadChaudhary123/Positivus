import { useState } from "react";
import "../global/WorkingProcess.css";

const steps = [
  {
    number: "01",
    title: "Consultation",
    description:
      "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
  },
  {
    number: "02",
    title: "Research and Strategy Development",
    description:
      "We conduct in-depth research and develop a tailored strategy aligned with your business goals.",
  },
  {
    number: "03",
    title: "Implementation",
    description:
      "Our team executes the strategy with precision using the latest tools and techniques.",
  },
  {
    number: "04",
    title: "Monitoring and Optimization",
    description:
      "We continuously monitor performance and optimize campaigns for best results.",
  },
  {
    number: "05",
    title: "Reporting and Communication",
    description:
      "Detailed reports and clear communication keep you informed every step of the way.",
  },
  {
    number: "06",
    title: "Continual Improvement",
    description:
      "We refine and improve strategies based on data and evolving business needs.",
  },
];

export default function WorkingProcess() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="process-section">
      <div className="process-header">
        <span className="process-badge">Our Working Process</span>
        <p className="process-subtitle">
          Step-by-Step Guide to Achieving Your Business Goals
        </p>
      </div>

      <div className="process-list">
        {steps.map((step, index) => {
          const isActive = activeIndex === index;

          return (
            <div
              key={index}
              className={`process-item ${isActive ? "active" : ""}`}
              onClick={() => setActiveIndex(index)}
            >
              <div className="process-left">
                <span className="process-number">{step.number}</span>
                <h3 className="process-title">{step.title}</h3>
              </div>

              <div className="process-icon">
                {isActive ? "−" : "+"}
              </div>

              {isActive && (
                <div className="process-content">
                  <div className="divider" />
                  <p>{step.description}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
