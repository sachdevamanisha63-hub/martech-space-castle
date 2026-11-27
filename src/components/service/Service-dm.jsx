import bg3 from 'public/assets/img/all-images/bg/About-Bg-Image-480-X-570.png';
import bg4 from 'public/assets/img/all-images/bg/team-bg.jpg';
import logo from 'public/assets/img/icons/sub-logo1.svg';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa6';
import check1 from 'public/assets/img/icons/check1.svg';

const Service_dm = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js';
    script.async = true;
    document.body.appendChild(script);
    
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <>
      <div className="about5-section-area sp5" 
        style={{
          backgroundImage: `url(${bg4.src})`,
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
        }}>
        <Container>
          <Row className="align-items-center">
            <Col lg={5} data-aos="zoom-in" data-aos-duration={1000}>

              <div
                className="img1 content-video"
                style={{
                  backgroundImage: `url(${bg3.src})`,
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: 'cover',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: '300px',
                  position: 'relative'
                }}>
                
                <style dangerouslySetInnerHTML={{__html: `
                  .content-video lottie-player {
                    background: transparent !important;
                  }
                  /* Penetrates deep into the rendered canvas/SVG to transparentize the black background blocks */
                  .content-video svg path[fill="rgb(12,12,17)"],
                  .content-video svg rect[fill="rgb(12,12,17)"] {
                    fill: transparent !important;
                    opacity: 0 !important;
                  }
                `}} />
                
                <lottie-player
                  src="/assets/animation/digital-mar.json"
                  background="transparent"
                  speed="1"
                  style={{ width: '100%', height: '100%' }}
                  loop
                  autoplay
                ></lottie-player>

              </div>
            </Col>
            
            <Col lg={1} />
            
            <Col lg={6}>
              <div className="about5-header heading7">
                <h5 data-aos="fade-left" data-aos-duration={800}>
                  <span>
                    <Image src={logo} alt="Logo" />
                  </span>
                  Marketing Solution
                </h5>
                <div className="space18" />
                <h2 className="text-anime-style-3">Digital Marketing</h2>
                <div className="space16" />
                <p data-aos="fade-left" data-aos-duration={900}>
                  Having a brand without a brand language is a red flag. Our digital marketing consultants create a relatable brand language and deliver it to your target audience via the best suited digital platforms. We help you understand your brand inside out and pave the way for exponential scalability.
                </p>
                <div className="space14" />
                <Row>
                  <Col lg={12} md={12}>
                    <ul className="list p-0">
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        SEO (Local, Technical, E-commerce)
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Content Marketing
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Social Media Marketing (Organic + Paid)
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        App Store Optimization (ASO)
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Pay Per Click (PPC – Google, Meta, YouTube)
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Affiliate Marketing
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Influencer & Outreach Marketing
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Email & WhatsApp Marketing
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Online Reputation Management (ORM)
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Conversion Rate Optimization (CRO)
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Marketing Automation (CRM Funnels, Drips)
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Video Marketing (Reels, Ads, Explainers)
                      </li>
                    </ul>
                  </Col>
                </Row>
                <div className="space32" />
                <div className="btn-area1" data-aos="fade-left" data-aos-duration={1100}>
                  <Link className="vl-btn6" href="/consultation">
                    Start Your Project Now
                    <span className="arrow1">
                      <FaArrowRight className="fa-solid" />
                    </span>
                    <span className="arrow2">
                      <FaArrowRight className="fa-solid" />
                    </span>
                  </Link>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default Service_dm;