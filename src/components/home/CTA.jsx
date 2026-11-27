import bg1 from 'public/assets/img/all-images/bg/cta-bg.jpg';
import cta1 from 'public/assets/img/all-images/cta/Gursimran.png';
import element7 from 'public/assets/img/elements/M-Tech-Logo.png';
import check1 from 'public/assets/img/icons/check5.svg';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa6';
const CTA = () => {
  return <>
      <div className="cta1-section-area sp11" style={{
      backgroundImage: `url(${bg1.src})`,
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'cover'
    }}>
        <Container>
          <Row>
            <Col lg={6}>
              <div className="cta-header heading1">
                <h2 data-aos="fade-left" data-aos-duration={700}>
                 Let's Solve Your Business Challenges Together
                </h2>
                <div className="space16" />
                <p data-aos="fade-left" data-aos-duration={800}>
                  Book a consultation, discuss your business goals and requirements, we will recommend practical solutions designed to help your business grow with clarity and confidence.
                </p>
                <div className="space24" />

                 <div className="btn-area1" data-aos="fade-left" data-aos-duration={1000}>
                    <Link href="/consultation" className="vl-btn1">
                      Let’s Connect <FaArrowRight className="fa-solid" />
                    </Link>
                  </div>
                {/* <form data-aos="fade-left" data-aos-duration={900}>
                  <input type="text" placeholder="Email Address" />
                  <button type="submit" className="vl-btn1">
                    Subscribe <FaArrowRight className="fa-solid" />
                  </button>
                </form> */}
              </div>
            </Col>
            <Col lg={2} />
            <Col lg={4}>
              <div className="cta-images">
                <Image src={element7} alt="Element" className="elements7 keyframe5" />
                <div className="img1">
                  <Image src={cta1} alt="CTA" />
                </div>
                <ul className="aniamtion-key-1">
                  <li>
                    <Link href="">
                      <Image src={check1} alt="Check Icon" />
                      Marketing Strategy Consultation
                    </Link>
                  </li>
                  <li>
                    <Link href="">
                      <Image src={check1} alt="Check Icon" />
                      Marketing Technology Consultation
                    </Link>
                  </li>
                  <li>
                    <Link href="">
                      <Image src={check1} alt="Check Icon" />
                      Software & App Development
                    </Link>
                  </li>
                </ul>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>;
};
export default CTA;