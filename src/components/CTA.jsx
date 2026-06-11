import React from 'react';
import { FaCheckCircle, FaClipboardList, FaPhoneAlt, FaShieldAlt } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import quoteImage from '../assets/quote-scene.png';

const steps = [
  { label: 'Tell us your needs', icon: FaClipboardList },
  { label: 'Get personalized coverage', icon: FaShieldAlt },
  { label: "You're protected!", icon: FaCheckCircle },
];

function CTA({ onGetQuote }) {
  return (
    <section className="cta" id="quote">
      <img src={quoteImage} alt="" className="cta-bg" />
      <div className="cta-overlay" />
      <div className="cta-content">
        <div className="cta-left">
          <div className="cta-copy">
            <h2>Get a <span>Quote</span> in Minutes</h2>
            <p>It's fast, easy, and completely free.</p>
          </div>

          <ol className="cta-steps">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <React.Fragment key={step.label}>
                  <li className="cta-step-item">
                    <div className="step-icon-wrapper">
                      <Icon className="step-icon" />
                    </div>
                    <span className="step-label">{step.label}</span>
                  </li>
                  {index < steps.length - 1 && (
                    <span className="cta-step-separator">
                      <FiArrowRight />
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </ol>
        </div>

        <div className="cta-right">
          <div className="cta-actions">
            <button className="btn btn-gold" onClick={onGetQuote}>
              Get a Free Quote →
            </button>
            <a className="cta-phone" href="tel:18001234567">
              <div className="phone-icon-wrapper">
                <FaPhoneAlt />
              </div>
              <span>1800-123-4567</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTA;

