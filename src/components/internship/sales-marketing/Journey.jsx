import React from 'react';

const Journey = () => {
  const journeySteps = [
    {
      num: "01",
      title: "Professionally communicate in business settings."
    },
    {
      num: "02",
      title: "Create strong client relationships through consultative selling."
    },
    {
      num: "03",
      title: "Develop a deep understanding of customer behaviors and the market."
    },
    {
      num: "04",
      title: "Work with confidence in regard to CRM, ERP and business automation."
    },
    {
      num: "05",
      title: "Analyze business performance using KPI's and reporting tools."
    },
    {
      num: "06",
      title: "Collaborate effectively on projects in the business field."
    }
  ];

  // generic value props that fill the empty space below the subtitle —
  // same pattern used across the other sections, themed for sales/marketing internship
  const gainFeatures = [
    { icon: "📞", title: "Client-Facing Experience" },
    { icon: "📊", title: "CRM & Reporting Tools" },
    { icon: "🎓", title: "Internship Certificate" },
  ];

  return (
    <section className="agency-journey-section">
      <div className="main-container">
        <div className="split-scroll-grid">

          {/* Left Column - Sticky Heading Panel */}
          <div className="sticky-left-panel">
            <div className="left-panel-decor" aria-hidden="true">
              <span className="decor-circle circle-lg" />
              <span className="decor-circle circle-sm" />
              <span className="decor-dot" />
            </div>

            <div className="about6-header heading7 bg-heading">
              <h2 className="text-anime-style-3">
                Your <span className="highlight-text">What You'll Gain</span>
              </h2>
              <div className="space50" />
            </div>

            <p className="section-subtitle">
            On successful completion of this course, you will have the ability to:
            </p>

            <div className="left-panel-bottom">
              <ul className="quick-feature-list">
                {gainFeatures.map((feature, idx) => (
                  <li key={idx} className="quick-feature-item">
                    <span className="feature-icon" aria-hidden="true">{feature.icon}</span>
                    <span className="feature-title">{feature.title}</span>
                  </li>
                ))}
              </ul>

              {/* <a href="#apply" className="left-panel-cta">
                Apply for Internship
                <span className="cta-arrow" aria-hidden="true">→</span>
              </a> */}
            </div>
          </div>

          {/* Right Column - Scrollable Items Panel */}
          <div className="scrollable-right-panel">
            {journeySteps.map((step, idx) => (
              <div key={idx} className="journey-service-row">

                {/* Number Indicator Component */}
                <div className="step-counter-box">
                  <div className="number">{step.num}</div>
                  <div className="animated-progress-line"></div>
                </div>

                {/* Content Info Block */}
                <div className="step-info-block">
                  <h3 className="step-heading-title">{step.title}</h3>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Journey;