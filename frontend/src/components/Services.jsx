import React from 'react';

const Services = () => {
  const services = [
    {
      icon: '🗣️',
      title: 'Speech Therapy',
      description: 'Comprehensive speech and language rehabilitation for stroke patients. Our certified speech-language pathologists help restore communication abilities, swallowing functions, and cognitive skills affected by stroke.',
      specialty: 'speech-therapy',
      features: ['Language Recovery', 'Swallowing Therapy', 'Cognitive Communication', 'Voice Rehabilitation']
    },
    {
      icon: '🏃‍♂️',
      title: 'Physical Therapy',
      description: 'Specialized physical rehabilitation programs designed to help stroke survivors regain mobility, strength, and independence. Our expert therapists create personalized treatment plans for optimal recovery.',
      specialty: 'physical-therapy',
      features: ['Mobility Training', 'Strength Building', 'Balance Restoration', 'Motor Skills Recovery']
    }
  ];

  return (
    <section id="services" className="services">
      <div className="section-container">
        <div className="section-header">
          <h2>Our Specialized Therapy Services</h2>
          <p>Expert rehabilitation services designed specifically for stroke recovery and rehabilitation</p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className={`service-card ${service.specialty}`}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              
              <div className="service-features">
                <h4>Key Services:</h4>
                <ul>
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex}>{feature}</li>
                  ))}
                </ul>
              </div>
              
              <button className={`service-btn ${service.specialty}-btn`}>Schedule Consultation</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;