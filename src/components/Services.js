import React from 'react';
import './Services.css';

function Services() {
  const services = [
    {
      icon: '🛡️',
      title: 'Armed Security',
      description: 'Highly trained armed security personnel for maximum protection of your premises and assets.'
    },
    {
      icon: '👮',
      title: 'Security Guards',
      description: 'Professional security guards providing 24/7 monitoring and patrol services.'
    },
    {
      icon: '📹',
      title: 'CCTV Surveillance',
      description: 'Advanced surveillance systems with round-the-clock monitoring and recording.'
    },
    {
      icon: '🏢',
      title: 'Corporate Security',
      description: 'Comprehensive security solutions tailored for corporate offices and business facilities.'
    },
    {
      icon: '🎉',
      title: 'Event Security',
      description: 'Specialized security services for events, conferences, and public gatherings.'
    },
    {
      icon: '🚨',
      title: 'Emergency Response',
      description: 'Rapid response team available 24/7 for any security emergencies or threats.'
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <h2>Our Services</h2>
          <p>Comprehensive security solutions tailored to your needs</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
