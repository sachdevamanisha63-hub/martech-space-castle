import bg1 from 'public/assets/img/all-images/bg/service-bg1.png';
import bg3 from 'public/assets/img/all-images/bg/About-Bg-Image-480-X-570.png';
import elements27 from 'public/assets/img/elements/elements27.png';
import logo1 from 'public/assets/img/icons/sub-logo1.svg';
import check1 from 'public/assets/img/icons/check1.svg';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa6';

const Service_wd = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js';
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div
      className="about6-section-area-widget sp5" 
      style={{
        backgroundImage: `url(${bg1.src})`,
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
      }}>
      <Container>
        <Row className="align-items-center">

          <Col lg={5}>
            <div className="about6-header heading7 bg-heading">
              <h5>
                <span>
                  <Image src={logo1} alt="Logo" />
                </span>
                Web Application
              </h5>
              <div className="space18" />
              <h2 className="text-anime-style-3">Website Development</h2>
              <div className="space16" />
              <p data-aos="fade-left" data-aos-duration={900}>
               Launch an unbeatable website having scope of customisation, great speed, technical security and a perfect UI/UX strategy. Go beyond the traditional websites with ordinary features. Upgrade it according to the modern guidelines and user behavior. 
              </p>
              <div className="space24" />
              <Row>
                <Col lg={12} md={12}>
                  <ul className="list p-0">
                    <li><Image src={check1} alt="Check Icon" /> WordPress Development</li>
                    <li><Image src={check1} alt="Check Icon" /> Shopify Development</li>
                    <li><Image src={check1} alt="Check Icon" /> Laravel Development</li>
                    <li><Image src={check1} alt="Check Icon" /> React.js / Next.js Development</li>
                    <li><Image src={check1} alt="Check Icon" /> E-Commerce Store Development</li>
                    <li><Image src={check1} alt="Check Icon" /> Custom Landing Page Design</li>
                    <li><Image src={check1} alt="Check Icon" /> Website Maintenance Plans</li>
                  </ul>
                </Col>
              </Row>
              <div className="space32" />
              <div className="btn-area1" data-aos="fade-left" data-aos-duration={1200}>
                <Link href="/consultation" className="vl-btn2">
                  See How We Can Help <FaArrowRight />
                </Link>
              </div>
            </div>
          </Col>
          
          <Col lg={1} />
          
          <Col lg={6}>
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
                minHeight: '450px',
                borderRadius: '16px',
                overflow: 'hidden'
              }}>
              
              <lottie-player
                src="/assets/animation/web-dev.json"
                background="transparent"
                speed="1"
                loop
                autoplay
                style={{ width: '90%', height: '90%' }}
              ></lottie-player>

            </div>
          </Col>

        </Row>
      </Container>
    </div>
  );
};

export default Service_wd;