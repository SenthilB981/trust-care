import React from 'react';
import { FaBookOpen, FaHandshake, FaAward, FaShieldAlt } from 'react-icons/fa';
import teamImage from '../assets/about-team.png';

function AboutUs() {
  return (
    <section className="about-section section-pad" id="About" aria-label="About Trust Care Pro">
      <div className="about-container">
        
        {/* Left Column: Story & Highlights */}
        <div className="about-content">
          <div className="about-tagline">
            <FaBookOpen className="about-tagline-icon" />
            <span>OUR STORY</span>
          </div>
          
          <h2 className="about-title">Built on Promise,<br />Powered by People</h2>
          
          <p className="about-description">
            Trust Care Pro was founded with a simple yet powerful vision — to make 
            premium insurance accessible, transparent, and truly reliable for every Indian 
            family. What started as a small advisory firm in 2010 has grown into one of the 
            most trusted insurance partners in the country.
          </p>
          
          <p className="about-description">
            We believe that insurance isn't just a financial product; it's a promise of 
            protection. That's why we work closely with every client to craft personalized 
            coverage plans that fit their unique needs and aspirations.
          </p>
          
          {/* Highlight Cards */}
          <div className="about-highlights">
            <div className="highlight-card">
              <div className="highlight-icon-wrap">
                <FaHandshake className="highlight-icon" />
              </div>
              <div className="highlight-text">
                <h3>Client-First Approach</h3>
                <p>Every decision we make starts with you.</p>
              </div>
            </div>
            
            <div className="highlight-card">
              <div className="highlight-icon-wrap">
                <FaAward className="highlight-icon" />
              </div>
              <div className="highlight-text">
                <h3>Award-Winning Service</h3>
                <p>Recognized nationally for excellence.</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Column: Image with floating badge */}
        <div className="about-image-column">
          <div className="about-image-wrapper">
            <img 
              src={teamImage} 
              alt="Trust Care Pro Professional Team" 
              className="about-team-img" 
            />
            
            {/* Licensing Badge */}
            <div className="about-badge">
              <FaShieldAlt className="about-badge-icon" />
              <span>IRDAI Licensed</span>
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
}

export default AboutUs;
