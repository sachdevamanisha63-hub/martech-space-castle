import React from 'react';

const Journey = () => {
  const journeySteps = [
    {
      num: "01",
      title: "Learn"
    },
    {
      num: "02",
      title: "Practice"
    },
    {
      num: "03",
      title: "Build"
    },
    {
      num: "04",
      title: "Execute"
    },
    {
      num: "05",
      title: "Present"
    },
    {
      num: "06",
      title: "Get Career Ready"
    }
  ];

  // generic value props that fill the empty space below the subtitle —
  // same pattern used on the homepage Work section
  const journeyFeatures = [
    { icon: "🧑‍🏫", title: "Live Mentor Support" },
    { icon: "📁", title: "Real Client Projects" },
    { icon: "💼", title: "Placement Assistance" },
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
                Your <span className="highlight-text">Learning Journey</span>
              </h2>
              <div className="space50" />
            </div>

            <p className="section-subtitle">
             The structure of our course provides a learning experience from understanding the basics to becoming entirely confident managing real life marketing projects. In six months, you will have learned enough to get; the required knowledge from real life, had the desired job &/or marketing experiences, and created the necessary portfolio for interviewing, working alone on freelance contracts, or designing your own company.
            </p>

            <div className="left-panel-bottom">
              <ul className="quick-feature-list">
                {journeyFeatures.map((feature, idx) => (
                  <li key={idx} className="quick-feature-item">
                    <span className="feature-icon" aria-hidden="true">{feature.icon}</span>
                    <span className="feature-title">{feature.title}</span>
                  </li>
                ))}
              </ul>
{/* 
              <a href="#enroll" className="left-panel-cta">
                Enroll Now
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