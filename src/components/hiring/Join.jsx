import React from 'react';
import { FaGraduationCap, FaBriefcase, FaUsersGear, FaUserCheck } from 'react-icons/fa6';
import { FiCpu, FiTrendingUp, FiLayers, FiCheckCircle } from 'react-icons/fi';

const GlareHover = ({
  width = '500px',
  height = '500px',
  background = '#000',
  borderRadius = '10px',
  borderColor = '#333',
  children,
  glareColor = '#ffffff',
  glareOpacity = 0.5,
  glareAngle = -45,
  glareSize = 250,
  transitionDuration = 650,
  playOnce = false,
  className = '',
  style = {}
}) => {
  const hex = glareColor.replace('#', '');
  let rgba = glareColor;
  if (/^[0-9A-Fa-f]{6}$/.test(hex)) {
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    rgba = `rgba(${r}, ${g}, ${b}, ${glareOpacity})`;
  } else if (/^[0-9A-Fa-f]{3}$/.test(hex)) {
    const r = parseInt(hex[0] + hex[0], 16);
    const g = parseInt(hex[1] + hex[1], 16);
    const b = parseInt(hex[2] + hex[2], 16);
    rgba = `rgba(${r}, ${g}, ${b}, ${glareOpacity})`;
  }
  const vars = {
    '--gh-width': width,
    '--gh-height': height,
    '--gh-bg': background,
    '--gh-br': borderRadius,
    '--gh-angle': `${glareAngle}deg`,
    '--gh-duration': `${transitionDuration}ms`,
    '--gh-size': `${glareSize}%`,
    '--gh-rgba': rgba,
    '--gh-border': borderColor,
    ...style
  };

  return (
    <>
      <style>{`
        .custom-glare-wrapper {
          width: var(--gh-width);
          height: var(--gh-height);
          background: var(--gh-bg);
          border-radius: var(--gh-br);
          border: 1px solid var(--gh-border);
          overflow: hidden;
          position: relative;
        }
        .custom-glare-wrapper::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            var(--gh-angle),
            hsla(0, 0%, 0%, 0) 60%,
            var(--gh-rgba) 70%,
            hsla(0, 0%, 0%, 0),
            hsla(0, 0%, 0%, 0) 100%
          );
          transition: var(--gh-duration) ease;
          background-size: var(--gh-size) var(--gh-size), 100% 100%;
          background-repeat: no-repeat;
          background-position: -100% -100%, 0 0;
          pointer-events: none;
        }
        .custom-glare-wrapper:hover {
          cursor: pointer;
        }
        .custom-glare-wrapper:hover::before {
          background-position: 100% 100%, 0 0;
        }
      `}</style>
      <div
        className={`custom-glare-wrapper ${className}`}
        style={vars}
      >
        {children}
      </div>
    </>
  );
};

const Join = () => {
  const features = [
    {
      icon: <FiCpu size={28} style={{ color: '#547ef7' }} />,
      title: 'Innovative Tech Stack'
    },
    {
      icon: <FiTrendingUp size={28} style={{ color: '#547ef7' }} />,
      title: 'Fast-Paced Growth'
    },
    {
      icon: <FiLayers size={28} style={{ color: '#547ef7' }} />,
      title: 'Creative Culture'
    },
    {
      icon: <FiCheckCircle size={28} style={{ color: '#547ef7' }} />,
      title: 'Impact Driven Work'
    }
  ];

  return (
    <section className="career1-section" style={{ padding: '80px 0', position: 'relative', background: '#ffffff' }}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 col-md-12">
            <div className="text-content" style={{ paddingRight: '20px' }}>
              <div className="text-content">
                <h1 className="title">
                  Join the Minds Behind
                  <span className="gradient-text"> Tomorrow's Growth  </span> Stories
                </h1>
              </div>
              <p className="description" style={{ color: '#555', lineHeight: '1.7', fontSize: '16px' }}>
                Martech Space Castle brings together marketing, technology, creativity, and innovation to help businesses be successful in today’s ever-changing economy. If you want to grow with us by being a constant learner, problem-solver, and impact-maker, then we would like to have you join our team!
              </p>
            </div>
          </div>

          <div className="col-lg-6 col-md-12">
            <div className="row g-4" style={{ marginTop: '20px' }}>
              {features.map((feat, index) => (
                <div className="col-sm-6" key={index}>
                  <GlareHover
                    width="100%"
                    height="100%"
                    background="#ffffff"
                    borderRadius="16px"
                    borderColor="#f3f4f6"
                    glareColor="#547ef7"
                    glareOpacity={0.15}
                    glareAngle={-35}
                    glareSize={200}
                    transitionDuration={700}
                    style={{
                      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.04)'
                    }}
                  >
                    <div className="feature-hero-card" style={{
                      padding: '30px 24px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                      justifyContent: 'center',
                      height: '100%',
                      width: '100%'
                    }}>
                      <div className="card-icon-wrap" style={{
                        background: '#f6f3fe',
                        width: '56px',
                        height: '56px',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '14px'
                      }}>
                        {feat.icon}
                      </div>
                      <h4 style={{ fontSize: '16px', fontWeight: '600', margin: '0', color: '#111827', lineHeight: '1.4' }}>
                        {feat.title}
                      </h4>
                    </div>
                  </GlareHover>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Join;