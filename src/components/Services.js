import React from 'react';
import './Services.css';

function Services() {
  const services = [
    {
      icon: '🛡️',
      title: 'Security Guards',
      description: 'Highly trained and professional security personnel providing 24/7 protection for your residential and commercial properties.',
      features: ['24/7 Availability', 'Trained Personnel', 'Background Verified']
    },
    {
      icon: '🏢',
      title: 'Corporate Security',
      description: 'Comprehensive security solutions tailored for corporate offices, ensuring a safe and secure work environment.',
      features: ['Access Control', 'Visitor Management', 'Emergency Response']
    },
    {
      icon: '🧹',
      title: 'Housekeeping Services',
      description: 'Professional cleaning and maintenance services to keep your premises spotless and well-maintained.',
      features: ['Daily Cleaning', 'Deep Cleaning', 'Sanitization']
    },
    {
      icon: '🏠',
      title: 'Residential Security',
      description: 'Dedicated security guards for residential complexes, apartments, and gated communities.',
      features: ['Gated Entry', 'Patrol Services', 'CCTV Monitoring']
    },
    {
      icon: '🏭',
      title: 'Industrial Security',
      description: 'Specialized security solutions for factories, warehouses, and industrial facilities.',
      features: ['Perimeter Security', 'Asset Protection', 'Safety Compliance']
    },
    {
      icon: '✨',
      title: 'Facility Management',
      description: 'Complete facility management including housekeeping, maintenance, and security services.',
      features: ['Integrated Services', 'Cost Effective', 'Quality Assured']
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <span>Our Services</span>
          </div>
          <h2>Comprehensive Security & Housekeeping Solutions</h2>
          <p>Professional services tailored to meet your specific needs with excellence and reliability</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon-wrapper">
                <div className="service-icon">{service.icon}</div>
                <div className="icon-bg"></div>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M13.3334 4L6.00002 11.3333L2.66669 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="service-link">
                Get Quote
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;

