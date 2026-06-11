import React from 'react';
import { FaBriefcaseMedical, FaCarSide, FaHome, FaPlaneDeparture, FaUsers } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import healthImage from '../assets/trust-health.png';
import lifeImage from '../assets/trust-life.jpeg';
import propertyImage from '../assets/trust-property.png';
import carImage from '../assets/trust-car.png';
import otherImage from '../assets/trust-other.png';

const plans = [
  {
    title: 'Health Insurance',
    copy: 'Quality healthcare for you and your family.',
    image: healthImage,
    icon: FaBriefcaseMedical,
    tone: 'red',
  },
  {
    title: 'Life Insurance',
    copy: "Financial security for your family's future.",
    image: lifeImage,
    icon: FaUsers,
    tone: 'green',
  },
  {
    title: 'Property Insurance',
    copy: 'Protect your home and valuables from unexpected events.',
    image: propertyImage,
    icon: FaHome,
    tone: 'orange',
  },
  {
    title: 'Car Insurance',
    copy: 'Drive worry-free with comprehensive coverage for your vehicle.',
    image: carImage,
    icon: FaCarSide,
    tone: 'blue',
  },
  {
    title: 'Other Insurance',
    copy: "Travel, accident, critical illness and more. We've got you covered.",
    image: otherImage,
    icon: FaPlaneDeparture,
    tone: 'purple',
  },
];

function Plans({ onGetQuote }) {
  return (
    <section className="plans section-pad" id="plans">
      <div className="section-heading">
        <h2>Our Insurance Plans</h2>
        <p>Comprehensive protection for every aspect of your life.</p>
      </div>

      <div className="plans-grid">
        {plans.map((plan) => {
          const Icon = plan.icon;
          return (
            <article className="plan-card" key={plan.title}>
              <div className="plan-image">
                <img src={plan.image} alt={plan.title} />
              </div>
              <div className={`plan-icon ${plan.tone}`}>
                <Icon />
              </div>
              <h3>{plan.title}</h3>
              <p>{plan.copy}</p>
              <button 
                className="plan-learn-more" 
                onClick={() => onGetQuote(plan.title)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  font: 'inherit',
                  cursor: 'pointer',
                  alignItems: 'center',
                  color: '#a06b18',
                  display: 'inline-flex',
                  fontWeight: 800,
                  gap: '10px'
                }}
              >
                Learn More
                <FiArrowRight />
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Plans;
