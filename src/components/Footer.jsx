
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { FaInstagram, FaFacebookF } from "react-icons/fa";
import "../styles/Footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">

        {/* BRAND */}
        <div className="footer-brand-section">
          <Link to="/" className="footer-brand">
            LUMORA<span>.</span>
          </Link>

          <p className="footer-tagline">
            Move better. Feel stronger. Live brighter.
          </p>

          <p className="footer-description">
            A space to reconnect with your body, restore your mind,
            and build a healthier, stronger you.
          </p>

          <div className="footer-socials">
  <a
    href="https://instagram.com"
    aria-label="Instagram"
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaInstagram size={19} />
  </a>

           <a
    href="https://facebook.com"
    aria-label="Facebook"
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaFacebookF size={18} />
  </a>
</div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-column">
          <h4>EXPLORE</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/classes">Our Classes</Link>
          <Link to="/trainers">Our Trainers</Link>
          <Link to="/membership">Membership</Link>
        </div>

        {/* CONTACT */}
        <div className="footer-contact">
          <span className="footer-contact-label">GET IN TOUCH</span>

          <h3>
            Let's make
            <br />
            <em>wellness happen.</em>
          </h3>

          <p>
            Have questions about our classes, memberships or
            personal training? We'd love to help you find your
            perfect fit.
          </p>

          <Link to="/contact" className="footer-contact-btn">
            CONTACT THE STUDIO
            <ArrowUpRight size={18} />
          </Link>

          <span className="footer-contact-note">
            YOUR JOURNEY STARTS WITH A CONVERSATION.
          </span>
        </div>

      </div>

      <div className="footer-divider" />

      <div className="footer-bottom">

        <span className="footer-copyright">
          © {new Date().getFullYear()} LUMORA. ALL RIGHTS RESERVED.
        </span>

        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/about">ABOUT</Link>
          <Link to="/classes">CLASSES</Link>
          <Link to="/trainers">TRAINERS</Link>
          <Link to="/contact">CONTACT</Link>
        </nav>

        <a href="#top" className="footer-back-top">
          BACK TO TOP <ArrowUpRight size={15} />
        </a>

      </div>
    </footer>
  );
}
