import img9 from 'public/assets/img/all-images/about/Best-It-Solution-470-X-480.png';
import bg4 from 'public/assets/img/all-images/bg/team-bg.jpg';
import logo from 'public/assets/img/icons/sub-logo1.svg';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
// import CountUp from 'react-countup';
import { FaArrowRight } from 'react-icons/fa6';

const About = () => {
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
                className="img1"
                >
                <Image src={img9} alt="Author Image" className="about-img9" />
              </div>
            </Col>
            {/* <Col lg={1} /> */}
            <Col lg={7}>
              <div className="about5-header heading7">
                <h5 data-aos="fade-left" data-aos-duration={800}>
                  <span>
                    <Image src={logo} alt="Logo" />
                  </span>
                  Founder & Martech Consultant
                </h5>
                <div className="space18" />
                <h2 className="text-anime-style-3">Gursimran Singh</h2>
                <div className="space16" />
                <p data-aos="fade-left" data-aos-duration={900}>
                  Hey, I am the Founder and Chief Marketing and Technology Consultant at Martech Space Castle. With my experience and expertise in market research, strategy creation and technology innovation I helped many businesses and passionate entrepreneurs in building great brands. I believe in achieving performance driven results by unlocking the full digital potential with the help of strategic brand positioning, automation and intelligent systems. My blogs will help you in growing your businesses like a pro. These will address all your doubts regarding practical information, critical analysis, marketing trends, CRM integrations, lead generation, campaign optimisation or many more. My aim is to empower readers with the right guidance and solutions so they make informed and data-backed decisions to scale their brand in this frequently evolving digital space.
                </p>
                <div className="space32" />
                <div className="btn-area1" data-aos="fade-left" data-aos-duration={1100}>
                  <Link className="vl-btn6" href="/contact">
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

export default About
