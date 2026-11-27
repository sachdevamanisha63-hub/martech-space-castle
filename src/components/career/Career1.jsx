import React from 'react';
import { FiTrendingUp, FiLayers, FiAward } from 'react-icons/fi';
import Link from 'next/link';

const Career1 = () => {
  return (
    <section className="career1-section">
      <div className="bg-glow-element"></div>

      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 col-md-12">
            <div className="text-content">
              <h1 className="title">
                Your Dream
                <span className="gradient-text">Career Starts</span> Before Your First Job
              </h1>
              <p className="description">
                At Martech Space Castle, skill development institute, we help you develop job-ready skills. Enroll to go beyond theory with hands-on training, live projects, and industry-focused learning. Learn from industry experts to unlock unmatched career opportunities.
              </p>
            </div>
          </div>

          <div className="col-lg-6 col-md-12">
            <div className="premium-features-wrapper">
              <div className="feature-card-item card-one">
                <div className="card-inner">
                  <div className="icon-frame theme-bg-1">
                    <FiTrendingUp className="icon" />
                  </div>
                  <div className="card-info">
                    <h3>Hands-On Training</h3>
                    <p>Go beyond theory and learn by doing with real-world practice.</p>
                  </div>
                  <span className="card-number">01</span>
                </div>
              </div>

              <div className="feature-card-item card-two">
                <div className="card-inner">
                  <div className="icon-frame theme-bg-2">
                    <FiLayers className="icon" />
                  </div>
                  <div className="card-info">
                    <h3>Live Projects</h3>
                    <p>Work on actual industry projects to build a solid portfolio.</p>
                  </div>
                  <span className="card-number">02</span>
                </div>
              </div>

              <div className="feature-card-item card-three">
                <div className="card-inner">
                  <div className="icon-frame theme-bg-3">
                    <FiAward className="icon" />
                  </div>
                  <div className="card-info">
                    <h3>Industry Experts</h3>
                    <p>Learn directly from professionals ruling the market.</p>
                  </div>
                  <span className="card-number">03</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Career1;