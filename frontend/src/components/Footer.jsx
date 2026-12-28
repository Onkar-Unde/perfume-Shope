import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import "./Style/Footer.css";

const BRAND = "Avenue"; // same name as the navbar

const links = [
  ["Shop", "/shop"],
  ["About", "/about"],
  ["Contact", "/contact"],
  ["FAQ", "/faq"],
];

const socials = [
  ["Instagram", "https://instagram.com", FaInstagram],
  ["Facebook", "https://facebook.com", FaFacebook],
  ["Twitter", "https://twitter.com", FaTwitter],
  ["LinkedIn", "https://linkedin.com", FaLinkedin],
];

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Link to="/" className="footer-logo">{BRAND}<span>.</span></Link>
          <p className="footer-tagline">Quality products at the best prices. Your satisfaction is our priority.</p>
        </div>

        <nav className="footer-links" aria-label="Footer">
          <h3>Quick links</h3>
          {links.map(([label, to]) => (
            <Link key={label} to={to}>{label}</Link>
          ))}
        </nav>

        <div>
          <h3>Follow us</h3>
          <div className="social-icons">
          {socials.map(([label, url, Icon]) => (
            <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label}>
              <Icon />
            </a>
          ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} {BRAND}. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;