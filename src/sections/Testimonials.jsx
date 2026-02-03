import { useState } from "react";
import "../global/Testimonials.css";

const testimonials = [
  {
    text:
      "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.",
    name: "John Smith",
    role: "Marketing Director at XYZ Corp",
  },
  {
    text:
      "Positivus helped us scale our digital presence faster than we imagined. Their strategy and execution are top-notch.",
    name: "Sarah Johnson",
    role: "Head of Marketing at ABC Ltd",
  },
  {
    text:
      "An outstanding team that delivers real results. We saw improvements within months.",
    name: "Michael Lee",
    role: "Founder at Startup Hub",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section className="testimonials">
      <header className="testimonials-header">
        <span className="badge">Testimonials</span>
        <p>
          Hear from Our Satisfied Clients: Read Our Testimonials to Learn More
          about Our Digital Marketing Services
        </p>
      </header>

      <div className="slider">
        <button
          className="nav left"
          onClick={() =>
            setActive((active - 1 + testimonials.length) % testimonials.length)
          }
        >
          ←
        </button>

        <div className="viewport">
          <div
            className="track"
            style={{ transform: `translateX(-${active * 100}%)` }}
          >
            {testimonials.map((item, index) => (
              <div className="slide" key={index}>
                <div className="card">
                  <div className="bubble">
                    <p>{item.text}</p>
                  </div>
                  <div className="author">
                    <strong>{item.name}</strong>
                    <span>{item.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          className="nav right"
          onClick={() =>
            setActive((active + 1) % testimonials.length)
          }
        >
          →
        </button>
      </div>

      <div className="dots">
        {testimonials.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === active ? "active" : ""}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </section>
  );
}
