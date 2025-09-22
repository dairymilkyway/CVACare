import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Your Health, Our <span className="highlight">Priority</span>
            </h1>
            <p className="hero-subtitle">
              Providing comprehensive, compassionate healthcare services with cutting-edge 
              technology and experienced medical professionals dedicated to your wellbeing.
            </p>
            <div className="hero-stats">
              <div className="stat">
                <h3>10,000+</h3>
                <p>Patients Served</p>
              </div>
              <div className="stat">
                <h3>50+</h3>
                <p>Medical Experts</p>
              </div>
              <div className="stat">
                <h3>24/7</h3>
                <p>Emergency Care</p>
              </div>
            </div>
            <div className="hero-buttons">
              <button className="btn-primary">Book Appointment</button>
              <button className="btn-secondary">Emergency Care</button>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-card">
              <div className="hero-icon">🏥</div>
              <h3>Modern Healthcare</h3>
              <p>State-of-the-art medical facilities and equipment</p>
            </div>
            <div className="hero-card">
              <div className="hero-icon">👨‍⚕️</div>
              <h3>Expert Doctors</h3>
              <p>Board-certified physicians with years of experience</p>
            </div>
            <div className="hero-card">
              <div className="hero-icon">🩺</div>
              <h3>Comprehensive Care</h3>
              <p>Complete medical services under one roof</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;