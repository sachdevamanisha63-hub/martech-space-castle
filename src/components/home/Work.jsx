// 'use client';
// import Image from 'next/image';
// import { Container, Row, Col } from 'react-bootstrap';
// import logo from 'public/assets/img/icons/sub-logo1.svg';
// import hero1 from 'public/assets/img/all-images/bg/cta-counter-bg.jpg';
// // import element16 from 'public/assets/img/elements/elements16.png';
// import element1 from 'public/assets/img/elements/elements1.png';

// const partnerBrands = [
//   { id: '01', title: 'Highly Funded Startups' },
//   { id: '02', title: 'Corporates' },
//   { id: '03', title: 'Factories' },
//   { id: '04', title: 'Budding Entrepreneurs' },
// ];

// const Work = () => {
//   const marqueeItems = [...partnerBrands, ...partnerBrands, ...partnerBrands];

//   return (
//     <div className="homepage-root-wrapper">
//       <div
//         className="cyber-work-section"
//         style={{
//           backgroundImage: `url(${hero1.src})`,
//           backgroundPosition: 'center',
//           backgroundRepeat: 'no-repeat',
//           backgroundSize: 'cover',
//         }}
//       >
//         <Image src={element1} alt="Element Background" className="elements16 keyframe5" />      
//         <Container>
//           <Row>
//             <Col md={12}>
//               <div className="cyber-header-content">
//                 <div className="badge-wrapper">
//                   <span className="cyber-badge"> 
//                     <Image src={logo} alt="Logo" className="badge-icon" />
//                     HOW IT WORKS
//                   </span>
//                 </div>
//                 <h2 className="cyber-title">
//                   Brands We Partner For <br />
//                   Strategic & Faster Growth
//                 </h2>
//                 <p className="cyber-subtitle">
//                   We scale the future of industry by aligning with visionaries across the tech 
//                   ecosystem. Deep technology meets strategic capital.
//                 </p>
//               </div>
//             </Col>
//           </Row>
//         </Container>
//       </div>
//       <div className="cyber-marquee-container">
//         <div className="marquee-viewport">
//           <div className="marquee-track">
//             {marqueeItems.map((item, index) => (
//               <div className="cyber-pill" key={`${item.id}-${index}`}>
//                 <div className="pill-dot" />
//                 <span className="pill-text">{item.title}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Work;

import React from 'react';
import { FaAngleDown, FaAngleRight, FaArrowRight, FaBarsStaggered } from 'react-icons/fa6';

const defaultSteps = [
  {
    num: "01",
    title: "Highly Funded Startups",
    des: "Needs insightful and futuristic brand strategies along with a strategic action plan."
  },
  {
    num: "02",
    title: "Corporates",
    des: "Needs smart & effective solutions that can build accountability & reward systems."
  },
  {
    num: "03",
    title: "Factories",
    des: "Needs smart automation tools like ERPs and CRMs for smooth work flow and real time reporting."
  },
  {
    num: "04",
    title: "Budding Entrepreneurs",
    des: "Leaders having exciting and capable product or service based ideas to offer through a brand."
  },
];

const defaultFeatures = [
  { icon: "💡", title: "Strategic Thinking" },
  { icon: "🤝", title: "Dedicated Partner" },
  { icon: "🚀", title: "Faster Execution" },
];

const Work = ({
  heading = (
    <>
     Need Better Results? {" "}
      <span className="highlight-text">
        <br/>{" "}
        We Provide Consulation Before Execution
      </span>
    </>
  ),
  subtitle = "We scale the future of industry by aligning with visionaries across the tech ecosystem.",
  steps = defaultSteps,
  features = defaultFeatures, 
  ctaText = "Book a Consultation",
  ctaHref = "/consultation/",
  showDecor = true,          
}) => {
  return (
    <section className="agency-journey-section">
      <div className="main-container">
        <div className="split-scroll-grid">
          <div className="sticky-left-panel">
            {showDecor && (
              <div className="left-panel-decor" aria-hidden="true">
                <span className="decor-circle circle-lg" />
                <span className="decor-circle circle-sm" />
                <span className="decor-dot" />
              </div>
            )}

            <div className="about6-header heading7 bg-heading">
              <h2 className="text-anime-style-3">{heading}</h2>
              <div className="space50" />
            </div>

            <p className="section-subtitle">{subtitle}</p>

            {(features?.length > 0 || ctaText) && (
              <div className="left-panel-bottom">
                {features && features.length > 0 && (
                  <ul className="quick-feature-list">
                    {features.map((feature, idx) => (
                      <li key={idx} className="quick-feature-item">
                        <span className="feature-icon" aria-hidden="true">{feature.icon}</span>
                        <span className="feature-title">{feature.title}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {ctaText && (
                  <a href={ctaHref} className="left-panel-cta vl-btn6">
                    {ctaText}
                     <FaArrowRight className="fa-solid" />
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="scrollable-right-panel">
            {steps.map((step, idx) => (
              <div key={idx} className="journey-service-row">
                <div className="step-counter-box">
                  <div className="number">{step.num}</div>
                  <div className="animated-progress-line"></div>
                </div>

                <div className="step-info-block">
                  <h3 className="step-heading-title">{step.title}</h3>
                  <p className="step-heading-des">{step.des}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;