import React from 'react';
import { FaPlay } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import heroImage from '../assets/trust-hero.png';

function Hero() {
  return (
    <section className="hero" id="home">
      <img className="hero-bg" src={heroImage} alt="" />
      <div className="hero-overlay" />
      <div className="hero-content">
        <h1>
          Insurance for <br />
          a <span>Secure</span> Today &amp; <br />
          Better Tomorrow
        </h1>
        <p>
          Protect what matters most with our <br />
          trusted insurance plans for you <br />
          and your loved ones.
        </p>
        <div className="hero-actions">
          <a className="btn btn-gold" href="#plans">
            Explore Plans
            <FiArrowRight />
          </a>
          <a className="btn btn-outline" href="#quote">
            <span className="play-circle"><FaPlay /></span>
            How It Works
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
