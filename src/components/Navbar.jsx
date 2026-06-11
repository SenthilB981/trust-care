import React, { useState, useEffect } from 'react';
import { FaBars, FaChevronDown, FaTimes } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import logo from '../assets/trust-shield.png';

function Navbar({ onGetQuote }) {
  const [open, setOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#home');

  const closeMenu = () => setOpen(false);

  const handleLinkClick = (href) => {
    setActiveLink(href);
    closeMenu();
  };

  useEffect(() => {
    const sectionIds = ['home', 'plans', 'About', 'claims', 'contact'];
    const sections = sectionIds
      .map(id => document.getElementById(id))
      .filter(el => el !== null);

    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -50% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          if (id) {
            setActiveLink(`#${id}`);
          }
        }
      });
    }, observerOptions);

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return (
    <header className="navbar">
      <a className="brand" href="#home" onClick={() => handleLinkClick('#home')}>
        <img src={logo} alt="" className="brand-mark" />
        <span className="brand-text">
          <strong>TRUST CARE PRO</strong>
          <small>Reliable &amp; Secure</small>
        </span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <FaTimes /> : <FaBars />}
      </button>

      <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
        <a 
          className={activeLink === '#home' ? 'active' : ''} 
          href="#home" 
          onClick={() => handleLinkClick('#home')}
        >
          Home
        </a>
        <a 
          className={activeLink === '#plans' ? 'active' : ''} 
          href="#plans" 
          onClick={() => handleLinkClick('#plans')}
        >
          Insurance
        </a>
        <a 
          className={activeLink === '#About' ? 'active' : ''} 
          href="#About" 
          onClick={() => handleLinkClick('#About')}
        >
          About Us
        </a>
        <a 
          className={activeLink === '#claims' ? 'active' : ''} 
          href="#claims" 
          onClick={() => handleLinkClick('#claims')}
        >
          Claims
        </a>
        <a 
          className={activeLink === '#contact' ? 'active' : ''} 
          href="#contact" 
          onClick={() => handleLinkClick('#contact')}
        >
          Contact
        </a>
      </nav>

      <button className="btn btn-gold navbar-cta" onClick={onGetQuote}>
        Get a Quote
        <FiArrowRight />
      </button>
    </header>
  );
}

export default Navbar;

