import img9 from 'public/assets/img/all-images/others/Martech-A.jpg';
import bg4 from 'public/assets/img/all-images/bg/team-bg.jpg';
import logo from 'public/assets/img/icons/sub-logo1.svg';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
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
              <div className="img1" >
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
                  Administration
                </h5>
                <div className="space18" />
                <h2 className="text-anime-style-3">Martech Space Castle</h2>
                <div className="space16" />
                <p data-aos="fade-left" data-aos-duration={900}>
                  In the era of companies offering one-fit-for-all services, at Martech Space Castle we are one of the leading marketing and technology consulting companies offering insightful knowledge and smarter solutions to empower your businesses. Whether you are a corporate struggling to streamline the work process, highly funded startups trying to create a strong digital presence or a factory looking for smart automation systems to replace the chaotic manual work, feel free to connect with us. Our blogs offer strategic marketing insights and automation guides to the latest development related trends and branding expertise. Our insightful blogs are specially designed to offer pro-active strategies along with futuristic perspectives to drive sustainable growth. Our blogs will connect with you when your brand is navigating the turning point while chasing the unexpected challenges.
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
