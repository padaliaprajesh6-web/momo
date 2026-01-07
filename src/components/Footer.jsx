import React from "react";
import { Link } from "react-router-dom";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand Logo */}
        <div className="footer-brand">
          <img
            src="/assets/logo.png"
            alt="ShoeFlex Logo"
            className="footer-logo"
          />
          <h2>ShoeFlex</h2>
          <p className="brand-tagline">
            Where style meets comfort. Walk your way.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: support@shoeflex.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Address: 123 Sneaker Avenue, Mumbai, India</p>
        </div>

        {/* Newsletter Signup */}
        <div className="footer-newsletter">
          <h3>Newsletter</h3>
          <p>Subscribe for the latest sneakers & exclusive offers.</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Enter your email" />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      {/* Social Media */}
      <div className="footer-social">
        <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
        <a href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} ShoeFlex. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
