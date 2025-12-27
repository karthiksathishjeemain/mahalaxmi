import React from 'react';
import './About.css';

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2>About Us</h2>
            <p>
              Mahalakshmi Security Services has been a trusted name in the security industry
              for over a decade. We provide comprehensive security solutions to businesses,
              residential complexes, and events across the region.
            </p>
            <p>
              Our team of highly trained professionals is committed to delivering excellence
              in security services. We use the latest technology and best practices to ensure
              the safety and protection of our clients.
            </p>
            <div className="about-features">
              <div className="feature">
                <h3>10+</h3>
                <p>Years of Experience</p>
              </div>
              <div className="feature">
                <h3>500+</h3>
                <p>Trained Personnel</p>
              </div>
              <div className="feature">
                <h3>1000+</h3>
                <p>Satisfied Clients</p>
              </div>
              <div className="feature">
                <h3>24/7</h3>
                <p>Support Available</p>
              </div>
            </div>
          </div>
          <div className="about-image">
            <div className="image-placeholder">
              <span>🔒</span>
              <p>Your Safety, Our Priority</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
