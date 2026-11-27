import img10 from 'public/assets/img/all-images/service/mtc/Lets-Connect-Call-251x300-2.png';
import img9 from 'public/assets/img/all-images/others/Marketing-Technology-Solutions.avif';
import bg3 from 'public/assets/img/all-images/bg/About-Bg-Image-480-X-570.png';
import bg4 from 'public/assets/img/all-images/bg/team-bg.jpg';
import element47 from 'public/assets/img/elements/elements47.png';
import logo from 'public/assets/img/icons/sub-logo1.svg';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
// import CountUp from 'react-countup';
import { FaArrowRight } from 'react-icons/fa6';
import check1 from 'public/assets/img/icons/check1.svg';

const Service1 = () => {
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
            <Col lg={5} >
              <div
                className="img1 image-anime"
                style={{
                  backgroundImage: `url(${bg3.src})`,
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: 'cover',
                }}>
                <Image src={img9} alt="Marketing Meets Technology Image" className="about-img9" />
                {/* <Image src={img10} alt="Lets Connect Call Image" className="about-img10 aniamtion-key-1" /> */}
                {/* <Image src={element47} alt="Element" className="elements47" /> */}
              </div>
            </Col>
            <Col lg={1} />
            <Col lg={6}>
              <div className="about5-header heading7">
                <h5 data-aos="fade-left" data-aos-duration={800}>
                  <span>
                    <Image src={logo} alt="Logo" />
                  </span>
                  Marketing Meets Technology
                </h5>
                <div className="space18" />
                <h2 className="text-anime-style-3">Advanced Tech Solutions With Our Free Tech Consultation</h2>
                <div className="space16" />
                <p data-aos="fade-left" data-aos-duration={900}>
                 From corporations struggling with business operations management and highly funded startups trying to grow as a unicorn business to factories looking forward to moving from manual work to automation, we have the code that takes you one step closer to success. We are your reliable marketing and technology consultants and our customised development solutions are specifically designed to fulfill the complex requirements of your brand. Here are the best parts: 
                </p>
                <div className="space14" />
                <Row>
                  <Col lg={6} md={6}>
                    <ul className="list p-0">
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Informational Analysis
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Custom Solutions
                      </li>
                    </ul>
                  </Col>
                  <Col lg={6} md={6}>
                    <ul className="list p-0">
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Affordable 
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                       Expert & Futuristic
                      </li>
                    </ul>
                  </Col>
                </Row>
                <div className="space32" />
                <div className="btn-area1" data-aos="fade-left" data-aos-duration={1100}>
                  <Link className="vl-btn6" href="/consultation">
                    Schedule A Meeting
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

export default Service1
