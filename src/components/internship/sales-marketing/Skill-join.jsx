import React, { useEffect, useRef } from 'react';
import { 
  FiCheck, 
  FiBookOpen, 
  FiUserCheck, 
  FiTrendingUp, 
  FiLayers, 
  FiTarget, 
  FiHeart, 
  FiShield, 
  FiRefreshCw 
} from 'react-icons/fi';

const SkillsJoin = () => {
  const skills = [
    "Business Development",
    "Consultative Sales",
    "Client Relationship Management",
    "Corporate Communication",
    "Market Research",
    "Lead Qualification",
    "Negotiation Skills",
    "Strategic Thinking",
    "Business Analytics",
    "CRM & ERP Fundamentals",
    "Digital Business Solutions",
    "Presentation Skills",
    "Leadership & Teamwork",
    "Professional Networking",
    "Problem Solving"
  ];

  // Tailored React Icons matching the new business and client management layout context
  const audiences = [
    { text: "Students & Fresh Graduates", icon: <FiBookOpen /> },
    { text: "Sales Professionals", icon: <FiTrendingUp /> },
    { text: "Business Development Executives", icon: <FiTarget /> },
    { text: "Entrepreneurs & Startup Founders", icon: <FiLayers /> },
    { text: "Marketing Professionals", icon: <FiUserCheck /> },
    { text: "Customer Success Executives", icon: <FiHeart /> },
    { text: "Account Managers", icon: <FiShield /> },
    { text: "Career Switchers", icon: <FiRefreshCw /> }
  ];

  const cardRefs = useRef([]);
  cardRefs.current = [];

  const addToRefs = (el) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el);
    }
  };

  useEffect(() => {
    const handleMouseMove = (e, card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const xc = rect.width / 2;
      const yc = rect.height / 2;
      
      const angleX = (yc - y) / 12; 
      const angleY = (x - xc) / 12;
      
      card.style.transform = `rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-8px)`;
    };

    const handleMouseLeave = (card) => {
      card.style.transform = `rotateX(0deg) rotateY(0deg) translateY(0px)`;
    };

    cardRefs.current.forEach(card => {
      card.addEventListener('mousemove', (e) => handleMouseMove(e, card));
      card.addEventListener('mouseleave', () => handleMouseLeave(card));
    });

    return () => {
      cardRefs.current.forEach(card => {
        if(card) {
          card.removeEventListener('mousemove', (e) => handleMouseMove(e, card));
          card.removeEventListener('mouseleave', () => handleMouseLeave(card));
        }
      });
    };
  }, []);

  return (
    <div className="premium-3d-wrapper">
      
      {/* SECTION 1: Skills You'll Develop */}
      <section className="skills-3d-section">
        <div className="section-title-area">
          <h2 className="title-gradient">Skills You'll Develop</h2>
        </div>
        <div className="skills-3d-grid">
          {skills.map((skill, index) => (
            <div className="skill-3d-card" key={index} ref={addToRefs}>
              <div className="card-content-3d">
                <div className="check-glow-badge">
                  <FiCheck strokeWidth={3} />
                </div>
                <span className="skill-title-text">{skill}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: Who Should Join? */}
      <section className="audience-3d-section">
        <div className="section-title-area">
          <h2 className="title-gradient">Who Should Join?</h2>
          <p className="subtitle-text">This program is ideal for:</p>
        </div>
        <div className="audience-3d-grid">
          {audiences.map((item, index) => (
            <div className="audience-3d-card" key={index} ref={addToRefs}>
              <div className="card-content-3d">
                <div className="audience-icon-sphere">
                  {item.icon}
                </div>
                <p className="audience-main-text">{item.text}</p>
              </div>
              <div className="card-laser-glow"></div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default SkillsJoin;