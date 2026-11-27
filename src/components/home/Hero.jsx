import Link from 'next/link';
import React, { useState, useEffect } from 'react'; 
import { FaArrowRight, FaPlay } from 'react-icons/fa6';

const Hero = () => {

  const [yearsCount, setYearsCount] = useState(0);
  const [projectsCount, setProjectsCount] = useState(0);
  useEffect(() => {
    const duration = 1500;
    const startTime = performance.now();

    const targetYears = 5;
    const targetProjects = 100;

    let animationFrameId;

    const updateCounts = (currentTime) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);

      const easeProgress = progress * (2 - progress);

      setYearsCount(Math.floor(easeProgress * targetYears));
      setProjectsCount(Math.floor(easeProgress * targetProjects));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(updateCounts);
      }
    };

    animationFrameId = requestAnimationFrame(updateCounts);

    return () => cancelAnimationFrame(animationFrameId); 
  }, []);

  return (
    <>
      <div className="hero-v3">
        <div className="orb-glow-1" />
        <div className="orb-glow-2" />
        <div className="mesh-overlay" />

        <div className="hero-inner">
          <div className="hero-headline">
            <div className="tag-wrapper">
              <div className="tag-carousel">
                <div className="tag">✦ Marketing meets Tech</div>
                <div className="tag">✦ Automation Engineered</div>
                <div className="tag">✦ Data Driven Scaling</div>
              </div>
            </div>
            <h1>
              Marketing & Technology  
              <br />
              Solutions That Help <br />Businesses <em>Grow <br />with Confidence</em><br />
            </h1>
          </div>

          <div className="hero-left">
            <p>
              Guesswork won’t work for your business anymore but a Digital Marketing Consultant and a tech expert would. Having a problem in growing your business digitally but unaware of the right solution? We provide you with the right marketing and technology solutions and direction.
            </p>
            <div className="btn-row">
              <Link href="/consultation" className="vl-btn6">
                Start Your Project <FaArrowRight />
              </Link>
            </div>
          </div>

          <div className="hero-center">
            <div className="img-float">
              <video
                src="/assets/img/all-images/hero/services4.mp4"
                autoPlay
                loop
                muted
                playsInline
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </div>
          </div>

          <div className="hero-right">
            <span className="eyebrow">Digital Marketing Consultant In India</span>
            <h2>Grow your business with reliable marketing & technology solutions</h2>
            <div className="stats-row">
              <div className="stat-item">
                <strong>{yearsCount}+</strong>
                <span>Years exp.</span>
              </div>
              <div className="stat-item">
                <strong>{projectsCount}+</strong>
                <span>Projects</span>
              </div>
              <div className="stat-item">
                <strong>98%</strong>
                <span>Satisfaction</span>
              </div>
            </div>
            <Link href="/contact" className="btn-outline">
              <span>Contact Us</span>
              <span className="cta-circle"><FaArrowRight /></span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;