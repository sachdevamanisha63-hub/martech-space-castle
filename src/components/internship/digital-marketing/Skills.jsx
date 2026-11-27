import React from 'react';

const Skills = () => {
  return (
    <section className="skills-section">
      <div className="container">
        <div className="content-box">

          {/* LEFT SIDE: Core Text Copy (unchanged) */}
          <div className="content-text">
            <div className="video-heading-box">
              <h2 className="video-heading">
                Launch Your{' '}
                <span className="highlight-text">Digital Marketing Career</span>{' '}
                with Real-World Skills
              </h2>
            </div>
            <p className="description-text">
              Martech Space Castle has created a comprehensive 6-Month Digital Marketing Program that will transition participants from academic to industry expectations. <br /><br />
              The program is designed to provide hands-on training through a combination of classes and on-the-job training. We cover everything required to be successful in today's digital world, including web development, social media marketing, search engine optimization (SEO), paid advertising, and AI-enhanced marketing.<br/><br/>
              This program provides practical skills and real-world exposure you need to be successful in the digital-first economy.
            </p>
          </div>

          {/* RIGHT SIDE: Browser / URL visual */}
          <div className="content-right-visual">

            <span className="floating-badge badge-1" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path d="M4 12l5 5L20 6" stroke="var(--theme2)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>

            <span className="floating-badge badge-2" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
                <circle cx="11" cy="11" r="7" stroke="var(--theme3)" strokeWidth="2.2"/>
                <path d="M20 20l-3.2-3.2" stroke="var(--theme3)" strokeWidth="2.2" strokeLinecap="round"/>
              </svg>
            </span>

            <span className="floating-badge badge-3" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path d="M3 17l6-6 4 4 8-8" stroke="var(--theme)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M15 7h6v6" stroke="var(--theme)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>

            <div className="browser-mockup">
              <div className="browser-topbar">
                <span className="dot dot-a"></span>
                <span className="dot dot-b"></span>
                <span className="dot dot-c"></span>
                <div className="url-pill">
                  <svg viewBox="0 0 24 24" width="12" height="12" fill="none">
                    <rect x="5" y="10" width="14" height="9" rx="2" stroke="var(--theme)" strokeWidth="1.6"/>
                    <path d="M8 10V7a4 4 0 118 0v3" stroke="var(--theme)" strokeWidth="1.6"/>
                  </svg>
                  <span>https://www.martechspacecastle.com/digital-marketing/</span>
                </div>
              </div>

              <div className="browser-screen">
                <div className="screen-glow"></div>

                <div className="metric-card card-primary">
                  <div className="metric-icon icon-theme">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                      <path d="M12 3l8 4-8 4-8-4 8-4z" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M6 11v4c0 1.5 2.7 3 6 3s6-1.5 6-3v-4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <span className="metric-label">Core Marketing Skills </span>
                    <span className="metric-value">14+</span>
                  </div>
                </div>

                <div className="metric-card card-secondary">
                  <div className="metric-icon icon-theme2">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
                      <path d="M4 12l5 5L20 6" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <span className="metric-label">Hands-on Projects</span>
                    <span className="metric-value">65+</span>
                  </div>
                </div>

                <div className="progress-row" aria-hidden="true">
                  <span className="progress-label">Career Preparedness</span>
                  <div className="progress-track">
                    <div className="progress-fill"></div>
                  </div>
                </div>

                <div className="bar-chart" aria-hidden="true">
                  <span style={{ '--bar-h': '35%', animationDelay: '0s' }}></span>
                  <span style={{ '--bar-h': '55%', animationDelay: '0.15s' }}></span>
                  <span style={{ '--bar-h': '45%', animationDelay: '0.3s' }}></span>
                  <span style={{ '--bar-h': '75%', animationDelay: '0.45s' }}></span>
                  <span style={{ '--bar-h': '65%', animationDelay: '0.6s' }}></span>
                  <span style={{ '--bar-h': '92%', animationDelay: '0.75s' }}></span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;