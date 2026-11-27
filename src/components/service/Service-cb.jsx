import bg3 from 'public/assets/img/all-images/bg/About-Bg-Image-480-X-570.png';
import bg4 from 'public/assets/img/all-images/bg/team-bg.jpg';
import logo from 'public/assets/img/icons/sub-logo1.svg';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa6';
import check1 from 'public/assets/img/icons/check1.svg';
import Script from 'next/script';

const Service_cb = () => {
  return (
    <>
      <Script 
        src="/assets/js/lottie-player.js" 
        strategy="afterInteractive" 
      />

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
                  minHeight: '300px' 
                }}>

                <lottie-player
                  src="/assets/animation/creative-branding.json"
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
                  Branding Solution
                </h5>
                <div className="space18" />
                <h2 className="text-anime-style-3">Creative & Branding</h2>
                <div className="space16" />
                <p data-aos="fade-left" data-aos-duration={900}>
                 Don't miss out on your Brand's signature! Our digital marketing consultants make sure to highlight your brand's identity consistently and across all the platforms. Our team focuses on all the desired factors strategically to build an unforgettable brand. From impressive logos to UI/UX, we do it all.
                </p>
                <div className="space14" />
                <Row>
                  <Col lg={12} md={12}>
                    <ul className="list p-0">
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Logo Design
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Banner Design
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Custom Web Design
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        UI/UX Design Services
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Brochure/Flyer Design
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Video & Photography (UGC, Studio Shoots)
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Brand Guidelines & Identity Kits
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
  )
}

export default Service_cb;