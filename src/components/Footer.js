import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Mahalaxmi Services</h3>
            <p>Your trusted partner in professional security guards and housekeeping services.</p>
            <div className="footer-badge">
              <span>🏆 Trusted Since 2014</span>
            </div>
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
            <h4>Our Services</h4>
            <ul>
              <li>Security Guards</li>
              <li>Housekeeping Services</li>
              <li>Corporate Security</li>
              <li>Facility Management</li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>📞 +1 (555) 123-4567</p>
            <p>✉️ info@mahalakshmi.com</p>
            <p>⏰ 24/7 Support Available</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Mahalaxmi Services. All rights reserved.</p>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <span>•</span>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

