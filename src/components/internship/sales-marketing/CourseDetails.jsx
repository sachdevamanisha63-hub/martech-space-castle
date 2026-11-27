import React, { useState } from 'react';

const CourseDetails = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const curriculumData = [
   {
    month: "Month 1 – Corporate Foundation & Business Fundamentals",
    overview: "To build a solid foundation for your future career, understand the workplace culture, basic principles of business, customer behavior patterns, and ways to conduct market research. You will also get to learn essential communication and networking skills.",
    skills: [
      "Workplace Culture", "Business Etiquette", "Professional Communication", "Time Management", 
      "Corporate Reporting", "Customer Acquisition", "Revenue Models", "Customer Lifecycle", 
      "Value Proposition", "Market Research", "Competitor Analysis", "Customer Behaviour", 
      "Opportunity Analysis", "Strategic Thinking", "Personal Branding", "Professional Networking", 
      "Social Selling", "Online Reputation"
    ]
  },
  {
    month: "Month 2 – Business Development & Global Sales",
    overview: "Learn how organizations can successfully identify customer needs to provide valuable solutions and grow into new markets around the world. You will learn about consultative selling, business practices globally, CRM, and business automation.",
    skills: [
      "Global Business", "Cross-Cultural Communication", "Market Dynamics", "Service Delivery", 
      "Consultative Selling", "Need Analysis", "Solution Mapping", "Stakeholder Management", 
      "Value Selling", "Digital Marketing", "Business Automation", "CRM Systems", 
      "ERP Workflows", "Process Management", "Technology Solutions"
    ]
  },
  {
    month: "Month 3 – Execution, Analytics & Leadership",
    overview: "You will acquire practical experience and develop self-confidence to apply what you have learned through working on industry based projects while also improving your presentation skills, analytical skills, leadership skills, and client relationship skills.",
    skills: [
      "Client Communication", "Proposal Writing", "Presentation Skills", "Negotiation Skills", 
      "Relationship Management", "Business Analytics", "KPI Analysis", "Data Interpretation", 
      "Dashboard Reporting", "Project Planning", "Team Collaboration", "Problem Solving", 
      "Leadership Skills", "Portfolio Building", "Interview Preparation", "Career Planning"
    ]
  }
  ];

  return (
    <div className="curriculum-container container">
        <div className="about6-header heading7 bg-heading">
                  <h2 className="text-anime-style-3">Program Curriculum</h2>
                  <div className="space50" />
                </div> 
      
      <div className="accordion-wrapper">
        {curriculumData.map((item, index) => {
          const isOpen = activeIndex === index;
          return (
            <div key={index} className={`accordion-item ${isOpen ? 'active' : ''}`}>
              <button 
                className="accordion-header" 
                onClick={() => toggleAccordion(index)}
                aria-expanded={isOpen}
                style={{ padding: '30px 20px' }}
              >
                <span className="month-heading-text">{item.month}</span>
                <span className="chevron-icon">
                  <svg width="14" height="9" viewBox="0 0 14 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 1L7 7L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </button>

              <div className="accordion-collapse">
                <div className="accordion-content-inner">
                  <div className="content-block">
                    <div className="section-block animate-fade-in">
                      <h4>Overview</h4>
                      <p>{item.overview}</p>
                    </div>

                    <div className="section-block animate-fade-in">
                      <h4>What You'll Learn</h4>
                      <div className="skills-grid">
                        {item.skills.map((skill, idx) => (
                          <span key={idx} className="skill-tag">{skill}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CourseDetails;