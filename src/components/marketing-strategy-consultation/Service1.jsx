import img10 from 'public/assets/img/all-images/service/msc/Go-Stratergic-251x300-2.png';
import img9 from 'public/assets/img/all-images/others/Data-Driven-Strategies.jpg';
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
                <h2 className="text-anime-style-3">Go Beyond Guess Work! Grow With Data-Driven Strategies</h2>
                <div className="space16" />
                <p data-aos="fade-left" data-aos-duration={900}>
                Running high budget campaigns, creating piles of content, posting on socials, playing around ads is not sufficient to build a scalable brand. Not knowing what is your brand's language, goals and requirements might be an overwhelming experience initially. Our free marketing strategy consultation acts like a brainstorming session for budding entrepreneurs and seasoned business owners. Here’s the best part:
                </p>
                <div className="space14" />
                <Row>
                  <Col lg={12} md={12}>
                    <ul className="list p-0">
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Consistent Brand Language
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                       Targeted Platforms Save Cost
                      </li>
                       <li>
                        <Image src={check1} alt="Check Icon" />
                        Clarity About Target Audience
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Even Growth Across All Platforms 
                      </li>
                    </ul>
                  </Col>
                </Row>
                <div className="space32" />
                <div className="btn-area1" data-aos="fade-left" data-aos-duration={1100}>
                  <Link className="vl-btn6" href="/consultation">
                    Connect To Strategise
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
