import "../global/Footer.css";
 import white from "../assets/white.svg"; // your Positivus logo
 import linkedin from "../assets/linkedin.svg";
 import facebook from "../assets/facebook.svg";
import twitter from "../assets/twitter.svg";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">

        {/* TOP BAR */}
        <div className="footer-header">
          <div className="footer-logo">
            <img src={white} alt="Positivus" />
          </div>

          <ul className="footer-nav">
            <li>About us</li>
            <li>Services</li>
            <li>Use Cases</li>
            <li>Pricing</li>
            <li>Blog</li>
          </ul>

          <div className="footer-socials">
            <img src={linkedin} alt="LinkedIn" />
            <img src={facebook} alt="Facebook" />
            <img src={twitter} alt="Twitter" />
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="footer-top">
          <div className="footer-left">
            <div className="contact-badge">Contact us:</div>

            <div className="contact-info">
              <p>Email: info@positivus.com</p>
              <p>Phone: 555-567-8901</p>
              <p>
                Address: 1234 Main St<br />
                Moonstone City, Stardust State 12345
              </p>
            </div>
          </div>

          <div className="footer-right">
            <div className="newsletter-box">
              <input type="email" placeholder="Email" />
              <button>Subscribe to news</button>
            </div>
          </div>
        </div>

        <div className="divider"></div>

        {/* BOTTOM */}
        <div className="footer-bottom">
          <p>© 2023 Positivus. All Rights Reserved.</p>
          <a href="#">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
