import React from 'react';

const About = () => {
  const team = [
    {
      name: 'Doctor 1',
      role: 'Speech-Language Pathologist',
      specialty: 'Speech Therapy',
      experience: '15+ years',
      image: '👩‍⚕️'
    },
    {
      name: 'Doctor 2',
      role: 'Physical Therapist',
      specialty: 'Physical Therapy',
      experience: '12+ years',
      image: '👨‍⚕️'
    },
    {
      name: 'Doctor 3',
      role: 'Rehabilitation Specialist',
      specialty: 'Stroke Recovery',
      experience: '18+ years',
      image: '👩‍⚕️'
    }
  ];

  return (
    <section id="about" className="about">
      <div className="section-container">
        <div className="about-content">
          <div className="about-text">
            <div className="section-header">
              <h2>About CVA Care</h2>
              <p>Specialized stroke rehabilitation and recovery center</p>
            </div>
            
            <div className="about-description">
              <p>
                CVA Care is a specialized rehabilitation center dedicated to helping stroke survivors 
                regain their independence and quality of life. Our expert team focuses exclusively on 
                stroke recovery through targeted speech and physical therapy programs.
              </p>
              <p>
                We understand that every stroke survivor's journey is unique. Our personalized approach 
                combines evidence-based treatments with compassionate care to maximize recovery potential 
                and help patients achieve their rehabilitation goals.
              </p>
            </div>
          </div>
        </div>

        <div className="team-section">
          <h3>Meet Our Expert Team</h3>
          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-image">{member.image}</div>
                <h4>{member.name}</h4>
                <p className="team-role">{member.role}</p>
                <p className="team-specialty">{member.specialty}</p>
                <p className="team-experience">{member.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;