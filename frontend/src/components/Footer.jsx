import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="section-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>CVA Care</h3>
            <p>Your trusted healthcare partner, committed to providing excellent medical care with compassion and expertise.</p>
            <div className="footer-social">
              <button className="social-btn">📘</button>
              <button className="social-btn">📱</button>
              <button className="social-btn">📸</button>
              <button className="social-btn">🐦</button>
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
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Cardiology</a></li>
              <li><a href="#services">Neurology</a></li>
              <li><a href="#services">Orthopedics</a></li>
              <li><a href="#services">Pediatrics</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="footer-contact">
              <p>📍 123 Healthcare Avenue<br />Medical District, MD 12345</p>
              <p>📞 (555) 123-4567</p>
              <p>✉️ info@cvacare.com</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2025 CVA Care. All rights reserved.</p>
            <div className="footer-links">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
              <a href="#accessibility">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;