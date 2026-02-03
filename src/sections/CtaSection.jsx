import "../global/CtaSection.css";
import illustration from "../assets/ctasection/cta-illustration.svg"; // replace with your image path

const CtaSection = () => {
  return (
    <section className="cta-wrapper">
      <div className="container">
        <div className="cta-container">
          {/* Left */}
          <div className="cta-content">
            <h2>Let’s make things happen</h2>
            <p>
              Contact us today to learn more about how our digital marketing
              services can help your business grow and succeed online.
            </p>
            <button className="cta-btn">Get your free proposal</button>
          </div>

          {/* Right */}
          <div className="cta-image">
            <img src={illustration} alt="CTA Illustration" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
