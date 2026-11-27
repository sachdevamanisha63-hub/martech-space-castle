import React, { useEffect, useRef } from 'react';
import { 
  FiCheck, 
  FiBookOpen, 
  FiAward, 
  FiTrendingUp, 
  FiBriefcase, 
  FiCpu, 
  FiVideo, 
  FiTarget, 
  FiRefreshCw, 
  FiLayers 
} from 'react-icons/fi';

const SkillsJoin = () => {
  const skills = [
    "Digital Marketing Strategy", "Content Writing", "Social Media Marketing",
    "Search Engine Optimization (SEO)", "Google Ads", "Meta Ads",
    "Canva Designing", "WordPress Website Management", "AI Marketing Tools",
    "Marketing Analytics", "Campaign Planning", "Lead Generation",
    "Branding", "Marketing Reporting", "Digital Business Growth"
  ];

  // Map each audience configuration with its specific contextual React Icon
  const audiences = [
    { text: "Students preparing for their careers", icon: <FiBookOpen /> },
    { text: "Fresh graduates", icon: <FiAward /> },
    { text: "Working professionals looking to upskill", icon: <FiTrendingUp /> },
    { text: "Entrepreneurs & Business Owners", icon: <FiBriefcase /> },
    { text: "Freelancers", icon: <FiCpu /> },
    { text: "Content Creators", icon: <FiVideo /> },
    { text: "Marketing Executives", icon: <FiTarget /> },
    { text: "Career Switchers", icon: <FiRefreshCw /> },
    { text: "Startup Founders", icon: <FiLayers /> }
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
      
      {/* SECTION 1: Skills You'll Master */}
      <section className="skills-3d-section">
        <div className="section-title-area">
          <h2 className="title-gradient">Skills You'll Master</h2>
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

      {/* SECTION 2: Who Should Join This Program? */}
      <section className="audience-3d-section">
        <div className="section-title-area">
          <h2 className="title-gradient">Who Should Join This Program?</h2>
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
        
        <div className="floating-prereq-banner">
          <p>
           You can take this course without knowledge of the subject—Only Interested, Determined to Learn, and Obedient desire to be successful.
          </p>
        </div>
      </section>

    </div>
  );
};

export default SkillsJoin;