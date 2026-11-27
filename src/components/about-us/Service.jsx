import work1 from 'public/assets/img/all-images/about/about2.png';
import work2 from 'public/assets/img/all-images/about/Find-Us-On-251x300-1.png';
import element10 from 'public/assets/img/elements/elements10.png';
import element11 from 'public/assets/img/elements/elements11.png';
import logo1 from 'public/assets/img/icons/sub-logo1.svg';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa6';

const Service = () => {
  return (
    <>
      <div className="work1-section-area sp5">
        <Image src={element11} alt="Element" className="elements9" />
        <Container>
          <Row className="align-items-center">
            <Col lg={5}>
              <div className="solution-header heading7">
                <h5>
                  <span>
                    <Image src={logo1} alt="Logo" />
                  </span>
                  Best It Solution
                </h5>
                <div className="space24" />
                <h2 className="text-anime-style-3">Meet the Vision Behind Martech Space Castle</h2>
                <div className="space16" />
                <p data-aos="fade-left" data-aos-duration={800}>
                 Mr Gursimran Singh, a visionary, empowering every chapter of Martech Space Castle's unbeatable story. He brought his dream to life and established a digital marketing agency offering guidance first then the suitable marketing and technology solutions. <br/><br/>
                 He decided to tap on the major problem "lack of customisation and awareness" in the market. He prefers insightful consultations over randomly picked services. This meticulous transformation of his ideas is now narrating the success stories of many businesses. He sowed Martech Space Castle to help you reap your brand’s success. 
                </p>
                <div className="space24" />
                <div className="btn-area1" data-aos="fade-left" data-aos-duration={1000}>
                  <Link href="/consultation" className="vl-btn2">
                    Discover Our Solutions <FaArrowRight className="fa-solid" />
                  </Link>
                </div>
              </div>
            </Col>
            <Col lg={2} />
            <Col lg={5}>
              <div className="soultions-images">
                <Image src={element10} alt="Element" className="elements10" />
                <div className="img1 image-anime">
                  <Image src={work1} width={526} alt="Work Image 1" className="img-fluid" />
                </div>
                <div className="img2 image-anime">
                  {/* <img src={work2} alt="Work Image" /> */}
                  {/* <Image src={work2} alt="Work Image 2" className="about-img10 aniamtion-key-1" /> */}
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  )
}

export default Service
