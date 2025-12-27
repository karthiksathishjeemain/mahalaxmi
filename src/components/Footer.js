import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Mahalakshmi Security</h3>
            <p>Your trusted partner in professional security services.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li>Armed Security</li>
              <li>Security Guards</li>
              <li>CCTV Surveillance</li>
              <li>Event Security</li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>📞 +1 (555) 123-4567</p>
            <p>✉️ info@mahalakshmisecurity.com</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Mahalakshmi Security Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
