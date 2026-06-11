import React from 'react';
import { FaClipboardCheck, FaHeadset, FaShieldAlt, FaTags } from 'react-icons/fa';

const features = [
  {
    title: 'Trusted Protection',
    copy: 'Reliable coverage from a company you can trust.',
    icon: FaShieldAlt,
  },
  {
    title: '24/7 Support',
    copy: "We're here for you anytime, anywhere.",
    icon: FaHeadset,
  },
  {
    title: 'Easy Claims',
    copy: 'Hassle-free claim process when you need it most.',
    icon: FaClipboardCheck,
  },
  {
    title: 'Affordable Plans',
    copy: 'Flexible plans that fit your needs and budget.',
    icon: FaTags,
  },
];

function Features() {
  return (
    <section className="features" id="claims" aria-label="Insurance service features">
      {features.map((feature) => {
        const Icon = feature.icon;
        return (
          <article className="feature-card" key={feature.title}>
            <span className="feature-icon"><Icon /></span>
            <div>
              <h3>{feature.title}</h3>
              <p>{feature.copy}</p>
            </div>
          </article>
        );
      })}
    </section>
  );
}

export default Features;
