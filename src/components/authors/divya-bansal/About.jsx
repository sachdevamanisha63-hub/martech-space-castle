import img9 from 'public/assets/img/all-images/others/Divya-Bansal.png';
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
                  Content Marketing Expert
                </h5>
                <div className="space18" />
                <h2 className="text-anime-style-3">Divya Bansal</h2>
                <div className="space16" />
                <p data-aos="fade-left" data-aos-duration={900}>
                 Hey, I am Divya Bansal, a passionate content writer and a content marketer at Martech Space Castle. Curating impactful brand narratives, goal-oriented brand strategies, engaging digital campaigns and many more. My blogs will touch several zones including brand storytelling, social media dynamics and content marketing. I will share insightful information about content planning, art of audience engagement, effective brand communication and many more. My blogs will navigate the bridge between creative story telling and measurable impact. These blogs will help businesses build strong online presence and drive digital growth across all platforms. 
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
