import img10 from 'public/assets/img/all-images/service/msc/Go-Stratergic-251x300-2.png';
import img9 from 'public/assets/img/all-images/others/about2.jpg';
import bg3 from 'public/assets/img/all-images/bg/About-Bg-Image-480-X-570.png';
import bg4 from 'public/assets/img/all-images/bg/team-bg.jpg';
import element47 from 'public/assets/img/elements/elements47.png';
import logo from 'public/assets/img/icons/sub-logo1.svg';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import check1 from 'public/assets/img/icons/check1.svg';

const Internship1 = () => {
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
                className="img1"
                style={{
                  backgroundImage: `url(${bg3.src})`,
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: 'cover',
                }}>
                <Image src={img9} alt="Marketing Meets Strategy Images" className="about-img9" />
                {/* <Image src={img10} alt="Go Stratergic Image" className="about-img10 aniamtion-key-1" /> */}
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
                  Marketing Meets Strategy
                </h5>
                <div className="space18" />
                <h2 className="text-anime-style-3">Why Choose Martech Space Castle?</h2>
                <div className="space16" />
                <p data-aos="fade-left" data-aos-duration={900}>
                With the benefit of experienced mentorship, you will gain real-world experience and develop the skills required to thrive in today's rapidly changing work environment.
                </p>
                <div className="space14" />
                <Row>
                  <Col lg={12} md={12}>
                    <ul className="list p-0">
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Industry-Relevant Curriculum
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Practical & Hands-On Learning
                      </li>
                       <li>
                        <Image src={check1} alt="Check Icon" />
                        Skill Development Training
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                         Expert Mentorship & Guidance
                      </li>
                        <li>
                        <Image src={check1} alt="Check Icon" />
                         Career-Focused Learning
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Professional Growth Opportunities
                      </li>
                       <li>
                        <Image src={check1} alt="Check Icon" />
                        Confidence & Communication Building
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                         Future-Ready Skills
                      </li>
                    </ul>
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

export default Internship1
