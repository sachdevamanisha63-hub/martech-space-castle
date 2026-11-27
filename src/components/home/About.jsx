'use client';
import img10 from 'public/assets/img/all-images/about/Find-Us-On-251x300.png';
import img9 from 'public/assets/img/all-images/about/about2.png';
import bg3 from 'public/assets/img/all-images/bg/About-Bg-Image-480-X-570.png';
import bg4 from 'public/assets/img/all-images/bg/team-bg.jpg';
import element47 from 'public/assets/img/elements/elements47.png';
import logo from 'public/assets/img/icons/sub-logo1.svg';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
// import CountUp from 'react-countup'
import { FaArrowRight } from 'react-icons/fa6';
import check1 from 'public/assets/img/icons/check1.svg';

const About = () => {
  return <>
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
                style={{
                   backgroundImage: `url(${bg3.src})`,
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: 'cover',
                }}>
                <Image src={img9} alt="About Bg" className="about-img9" priority />
                {/* <Image src={img10} alt="About Bg" className="about-img10 aniamtion-key-1" priority /> */}
                {/* <Image src={element47} alt="About Element" className="elements47" priority /> */}
              </div>
            </Col>
            <Col lg={1} />
            <Col lg={6}>
              <div className="about5-header heading7">
                <h5 data-aos="fade-left" data-aos-duration={800}>
                  <span>
                    <Image src={logo} alt="Logo" priority    />
                  </span>
                  About Martech Solution
                </h5>
                <div className="space18" />
                <h2 className="text-anime-style-3">We Solve The Challenges That Hold You Back</h2>
                <br />
                {/* <h4 className="text-anime-style-3">We Save Your Money! Your Reliable Marketing Consulting Firm</h4> */}
                <div className="space16" />
                <p data-aos="fade-left" data-aos-duration={900}>
                 One stop reliable Marketing & Technology solutions your brand needs. Every Question & Doubt is welcomed, at Martech Space Castle our Digital Marketing Consultants and tech experts recommend best suited digital growth solutions for you. From Martech consultation, strategic digital marketing solutions, marketing strategy and insightful audit reports to technical solutions, you get all.
                </p>
                <div className="space32" />
                <Row>
                  <Col lg={12} md={12}>
                    <ul className="list p-0">
                      <li>
                        <Image src={check1} alt="Check Icon" priority />
                      We begin with a conversation. We listen, understand your business.
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" priority    />
                       Our brand strategy consultant analyzes current challenges, identifies the gaps, and recommends best suited digital growth solutions.
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" priority />
                        We implement strategies, bring the plan into execution and optimize to achieve measurable business growth.
                      </li>
                    </ul>
                  </Col>
                </Row>
                <div className="space32" />
                <div className="btn-area1" data-aos="fade-left" data-aos-duration={1100}>
                  <Link className="vl-btn6" href="/contact">
                   Let’s Talk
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
    </>;
};

export default About
