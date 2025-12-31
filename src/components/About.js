import React from 'react';
import './About.css';

function About() {
  const features = [
    {
      icon: '🏆',
      number: '10+',
      label: 'Years Experience'
    },
    {
      icon: '👥',
      number: '500+',
      label: 'Trained Staff'
    },
    {
      icon: '😊',
      number: '1000+',
      label: 'Happy Clients'
    },
    {
      icon: '🌟',
      number: '100%',
      label: 'Satisfaction'
    }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <div className="section-badge">
              <span>About Us</span>
            </div>
            <h2>Your Trusted Partner in Security & Housekeeping</h2>
            <p className="lead">
              Mahalaxmi Services has been a trusted name in providing professional security guards and housekeeping services for over a decade. We are committed to excellence and reliability in everything we do.
            </p>
            <p>
              Our team of highly trained security personnel and housekeeping staff ensures that your premises are protected and maintained to the highest standards. We combine experience, professionalism, and dedication to deliver exceptional service.
            </p>
            <div className="about-highlights">
              <div className="highlight-item">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Verified & Background Checked Staff</span>
              </div>
              <div className="highlight-item">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>24/7 Support & Emergency Response</span>
              </div>
              <div className="highlight-item">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Customized Service Solutions</span>
              </div>
            </div>
          </div>
          <div className="about-stats">
            {features.map((feature, index) => (
              <div key={index} className="stat-card">
                <div className="stat-icon">{feature.icon}</div>
                <div className="stat-number">{feature.number}</div>
                <div className="stat-label">{feature.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

