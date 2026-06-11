import React from 'react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import logo from '../assets/trust-shield.png';

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-grid">
        <div className="footer-brand" id="about">
          <a className="brand footer-logo-wrap" href="#home">
            <img src={logo} alt="" className="brand-mark footer-mark" />
            <span className="brand-text">
              <strong>TRUST CARE PRO</strong>
              <small>Reliable &amp; Secure</small>
            </span>
          </a>
          <p>
            We are committed to protecting what matters most to you with reliable
            and affordable insurance solutions.
          </p>
          <div className="socials">
            <a href="#home" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#home" aria-label="Twitter"><FaTwitter /></a>
            <a href="#home" aria-label="LinkedIn"><FaLinkedinIn /></a>
            <a href="#home" aria-label="Instagram"><FaInstagram /></a>
          </div>
        </div>

        <div>
          <h3>Insurance</h3>
          <a href="#plans">Health Insurance</a>
          <a href="#plans">Life Insurance</a>
          <a href="#plans">Property Insurance</a>
          <a href="#plans">Car Insurance</a>
          <a href="#plans">Other Insurance</a>
        </div>

        <div>
          <h3>Company</h3>
          <a href="#about">About Us</a>
          <a href="#about">Our Team</a>
          <a href="#about">Careers</a>
          <a href="#resources">News &amp; Updates</a>
          <a href="#contact">Contact Us</a>
        </div>

        <div id="resources">
          <h3>Resources</h3>
          <a href="#resources">Blog</a>
          <a href="#resources">FAQs</a>
          <a href="#resources">Policy Documents</a>
          <a href="#quote">Claim Support</a>
        </div>

        <form className="newsletter">
          <h3>Newsletter</h3>
          <p>Subscribe to get the latest updates and offers.</p>
          <label>
            <span>Email</span>
            <input type="email" placeholder="Your Email" />
          </label>
          <button type="submit">Subscribe</button>
        </form>
      </div>

      <div className="footer-bottom">
        <p>(c) 2024 Trust Care Pro Insurance. All Rights Reserved.</p>
        <div>
          <a href="#home">Privacy Policy</a>
          <span />
          <a href="#home">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
