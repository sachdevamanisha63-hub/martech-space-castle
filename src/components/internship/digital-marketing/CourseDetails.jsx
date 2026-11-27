import React, { useState } from 'react';

const CourseDetails = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const curriculumData = [
    {
      month: "Month 1 – Digital Marketing Foundations & Content Writing",
      overview: "To begin your digital marketing career, first, you should understand how companies attract and convert customers online. Also, you will learn the basic concepts of digital marketing while developing your writing skills for use on behalf of brands to communicate and produce results.",
      skills: [
        "Digital Marketing", "Marketing Channels", "Consumer Journey", "Target Audience", 
        "Marketing Funnel", "Organic Marketing", "Paid Marketing", "Lead Generation", 
        "Blog Writing", "Social Captions", "Content Planning", "Storytelling", 
        "CTA Writing", "Keyword Research", "Hashtag Research", "Ad Copywriting"
      ]
    },
    {
      month: "Month 2 – Social Media Marketing & Canva Designing",
      overview: "Learn how brands utilise social media and develop their visual identity to establish presence online. You will practice developing material to attract attention, form a community, and build a strong brand identity.",
      skills: [
        "Instagram Marketing", "Facebook Marketing", "Content Strategy", "Content Calendar", 
        "Reels Creation", "Stories Creation", "Audience Engagement", "Trend Research", 
        "Competitor Analysis", "Social Analytics", "Canva Designing", "Brand Designing", 
        "Logo Design", "Marketing Creatives", "Banner Design", "Video Editing"
      ]
    },
    {
      month: "Month 3 – SEO & Website Management",
      overview: "Learn how search engines function and apply the techniques that will help websites rank higher on Google; including web management, the essentials of SEO, and creating a user-friendly experience for online visitors.",
      skills: [
        "Keyword Research", "On-Page SEO", "Meta Tags", "Image Optimization", 
        "SEO Audits", "Competitor Analysis", "Website Structure", "Landing Pages", 
        "WordPress Management", "Website Navigation", "Contact Forms", "UI Basics", 
        "UX Basics", "Content Upload"
      ]
    },
    {
      month: "Month 4 – Performance Marketing",
      overview: "Explore paid online advertising methods and learn how to develop traffic, leads, and sales for a business using data analysis to inform the creation of successful marketing campaigns. You will gain the experience of creating and optimising advertising strategies on all major digital platforms.",
      skills: [
        "Google Ads", "Meta Ads", "Search Campaigns", "Audience Targeting", 
        "Keyword Planning", "Ad Copywriting", "Budget Planning", "Campaign Setup", 
        "Campaign Optimization", "Lead Campaigns", "Traffic Campaigns", "Creative Strategy"
      ]
    },
    {
      month: "Month 5 – AI Marketing & Analytics",
      overview: "Understand the use of artificial intelligence to evolve digital marketing, along with the importance of measuring, tracking and improving marketing campaign performance. This will give you the necessary training and skill to make important marketing decisions based on reliable data.",
      skills: [
        "AI Marketing", "AI Content", "AI Research", "AI Workflows", "Creative Ideation", 
        "Website Analytics", "Social Analytics", "Campaign Reports", "Marketing KPIs", 
        "Performance Tracking", "Data Analysis"
      ]
    },
    {
      month: "Month 6 – Live Project & Industry Experience",
      overview: "Utilise this knowledge by completing live projects which replicate an agency or business environment. Develop confidence in yourself and grow your resume with first-hand experience of working in digital marketing. Concludes with a Final Presentation.",
      skills: [
        "Live Projects", "Social Management", "SEO Execution", "Content Writing", 
        "Canva Designing", "Competitor Research", "Campaign Planning", "Strategy Execution", 
        "Portfolio Building", "Final Presentation"
      ]
    }
  ];

  return (
    <div className="curriculum-container container">
        <div className="about6-header heading7 bg-heading">
                  <h2 className="text-anime-style-3">What You'll Learn</h2>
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