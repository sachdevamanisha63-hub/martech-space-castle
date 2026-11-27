import React from 'react';

const Journey = () => {
  const journeySteps = [
    {
      num: "01",
      title: "One Integrated Ecosystem"
    },
    {
      num: "02",
      title: "Consultation-First"
    },
    {
      num: "03",
      title: "Cross-Functional Expertise"
    },
    {
      num: "04",
      title: "Proven Industry Experience"
    },
    {
      num: "05",
      title: "Personalised Solutions"
    },
    {
      num: "06",
      title: "Built for Scalability"
    }
  ];

  const gainFeatures = [
    { icon: "🔗", title: "One Integrated Ecosystem" },
    { icon: "💡", title: "Consultation-First" },
    { icon: "🤝", title: "Cross-Functional Expertise" },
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
                The <span className="highlight-text">Advantage of Partnering With Us</span>
              </h2>
              <div className="space50" />
            </div>

            <p className="section-subtitle">
              The capabilities that give you an edge
            </p>

            <div className="left-panel-bottom">
              <ul className="quick-feature-list">
                {gainFeatures.map((feature, idx) => (
                  <li key={idx} className="quick-feature-item">
                    <span className="feature-icon" aria-hidden="true">
                      {feature.icon}
                    </span>
                    <span className="feature-title">
                      {feature.title}
                    </span>
                  </li>
                ))}
              </ul>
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
                  <h3 className="step-heading-title">
                    {step.title}
                  </h3>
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