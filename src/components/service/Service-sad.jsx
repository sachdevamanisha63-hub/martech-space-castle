import bg3 from 'public/assets/img/all-images/bg/About-Bg-Image-480-X-570.png';
import logo1 from 'public/assets/img/icons/sub-logo1.svg';
import elements27 from 'public/assets/img/elements/elements27.png';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa6';
import check1 from 'public/assets/img/icons/check1.svg';

const Service_sad = () => {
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
      <div className="about6-section-area-widget sp5">
        <Container>
          <Row className="align-items-center">

            <Col lg={5}>
              <div className="about6-header heading7 bg-heading">
                <h5>
                  <span>
                    <Image src={logo1} alt="Logo" />
                  </span>
                  Software Solution
                </h5>
                <div className="space18" />
                <h2 className="text-anime-style-3">Software & App Development</h2>
                <div className="space16" />
                <p data-aos="fade-left" data-aos-duration={900}>
                 No need to settle with off-the-shelf software that doesn't even align with your business requirements. Our tech experts create personalized and strategically curated software that is end-to-end encrypted, simplifies the workflow, accelerates, launches and future-proof your digital growth. 
                </p>
                <div className="space24" />
                <Row>
                  <Col lg={12} md={12}>
                    <ul className="list p-0">
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Custom Software Development
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        SaaS Development
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Web App Development
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Mobile App Development (iOS & Android)
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Cloud-Based App Development
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        API Development & Integration
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        DevOps & CI/CD Services
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Software Testing (QA)
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Enterprise Solution Development
                      </li>
                    </ul>
                  </Col>
                </Row>
                <div className="space32" />
                <div className="btn-area1" data-aos="fade-left" data-aos-duration={1200}>
                  <Link href="/consultation" className="vl-btn2">
                    See How We Can Help
                    <FaArrowRight />
                  </Link>
                </div>
              </div>
            </Col>
            <Col lg={1} />

            <Col lg={6} data-aos="zoom-in" data-aos-duration={1000}>
              <div className="images-area" style={{ position: 'relative' }}>

                <Image src={elements27} alt="Element" className="elements27" />

                <div
                  className="img1 content-video"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '100%',
                    minHeight: '440px',
                    position: 'relative',
                    zIndex: 2,
                    backgroundImage: `url(${bg3.src || bg3})`,
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: 'contain',
                    padding: '16px 40px'
                  }}>

                  <style dangerouslySetInnerHTML={{
                    __html: `
        .content-video lottie-player {
          background: transparent !important;
        }
        .content-video svg path[fill="rgb(12,12,17)"],
        .content-video svg rect[fill="rgb(12,12,17)"],
        .content-video svg path[fill="#0c0c11"],
        .content-video svg rect[fill="#0c0c11"] {
          fill: transparent !important;
          opacity: 0 !important;
        }
      `}} />

                  <lottie-player
                    src="/assets/animation/software-app.json"
                    background="transparent"
                    speed="1"
                    style={{ width: '100%', height: '100%' }}
                    loop
                    autoplay
                  ></lottie-player>

                </div>
              </div>
            </Col>

          </Row>
        </Container>
      </div>
    </>
  );
};

export default Service_sad;