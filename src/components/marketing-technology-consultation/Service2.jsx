import img13 from 'public/assets/img/all-images/service/mtc/Development-Solutions-570-X-320.png';
import img14 from 'public/assets/img/all-images/service/mtc/Development-Solutions-270-X-250.png';
import img15 from 'public/assets/img/all-images/service/mtc/Development-Solutions-270-X-250-2.png';
import bg1 from 'public/assets/img/all-images/bg/service-bg1.png';
import elements27 from 'public/assets/img/elements/elements27.png';
import icon2 from 'public/assets/img/icons/service-icon2.svg';
import icon5 from 'public/assets/img/icons/service-icon5.svg';
import logo1 from 'public/assets/img/icons/sub-logo1.svg';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa6';

const Service_sad = () => {
  return (
    <>
      <div
        className="about6-section-area-widget sp5"
        style={{
          backgroundImage: `url(${bg1.src})`,
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
        }}>
        <Container>
          <Row>
            <Col lg={5}>
              <div className="about6-header heading7 bg-heading">
                <h5>
                  <span>
                    <Image src={logo1} alt="Logo" />
                  </span>
                  Development Solutions
                </h5>
                <div className="space18" />
                <h2 className="text-anime-style-3">We Connect Innovation With Your Purpose</h2>
                <div className="space16" />
                <p data-aos="fade-left" data-aos-duration={900}>
                 We know the art of match making, right solutions for every problem and challenge. Connect with our technical expertise and solutions:
                </p>
                <div className="space24" />
                <div className="about-boxarea" data-aos="fade-left" data-aos-duration={1000}>
                  <div className="icons">
                    <Image src={icon2} alt="Service Icon" />
                  </div>
                  <div className="content-area">
                    <Link href="/service">Website Development</Link>
                    <div className="space16" />
                    <p>Let's combat poor first impressions, lack of mobile responsiveness, slow load times, non-scalable architecture and limited scope of customisation. Together we will curate an ultimate experience. </p>
                  </div>
                </div>
                <div className="space24" />
                <div className="about-boxarea" data-aos="fade-left" data-aos-duration={1100}>
                  <div className="icons">
                    <Image src={icon5} alt="Service Icon" />
                  </div>
                  <div className="content-area">
                    <Link href="/service">Software & App Development</Link>
                    <div className="space16" />
                    <p>No more disconnected systems, generic SaaS limitations, lack of real time data, slow development timelines, poor UX and inflexible systems. We will help you build something secure and futuristic. </p>
                  </div>
                </div>
                <div className="space32" />
                <div className="btn-area1" data-aos="fade-left" data-aos-duration={1200}>
                  <Link href="/consultation" className="vl-btn2">
                   Let’s Partner
                    <FaArrowRight />
                  </Link>
                </div>
              </div>
            </Col>
            <Col lg={1} />
            <Col lg={6}>
              <div className="images-area">
                <Image src={elements27} alt="Element" className="elements27" />
                <div className="img1 image-anime">
                  <Image src={img13} alt="Development Solutions Image" />
                </div>
                <Row>
                  <Col lg={6} md={6}>
                    <div className="img1 image-anime">
                      <div className="space30" />
                      <Image src={img14} alt="Development Solutions Image" />
                    </div>
                  </Col>
                  <Col lg={6} md={6}>
                    <div className="img1 image-anime">
                      <div className="space30" />
                      <Image src={img15} alt="Development Solutions Image" />
                    </div>
                  </Col>
                </Row>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  )
}

export default Service_sad
