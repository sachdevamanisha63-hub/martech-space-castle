import img13 from 'public/assets/img/all-images/service/Get-Your-Solution-Now-570-X-320.png';
import img14 from 'public/assets/img/all-images/service/Get-Your-Solution-Now-270x250.png';
import img15 from 'public/assets/img/all-images/service/Get-Your-Solution-Now-270x250-2.png';
import bg1 from 'public/assets/img/all-images/bg/service-bg1.png';
import elements27 from 'public/assets/img/elements/elements27.png';
// import icon2 from 'public/assets/img/icons/service-icon2.svg';
// import icon5 from 'public/assets/img/icons/service-icon5.svg';
import logo1 from 'public/assets/img/icons/sub-logo1.svg';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa6';
import check1 from 'public/assets/img/icons/check1.svg';

const Blog = () => {
  return (
    <>
      <div
        className="about6-section-area-widget sp5"
        style={{
          backgroundImage: `url(${bg1})`,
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
                  Get Your Solution Now
                </h5>
                <div className="space18" />
                <h2 className="text-anime-style-3">Our Marketing & Technology Consultation Is 100% Free </h2>
                <div className="space16" />
                <p data-aos="fade-left" data-aos-duration={900}>
                 Every successful brand starts with the right conversation. Share your goals and challenges with our digital marketing consultants and tech experts. Get a personalized action plan, proper strategy execution that drives measurable growth. 
                </p>
                <div className="space24" />
                 <Row>
                  <Col lg={12} md={12}>
                    <ul className="list p-0">
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Understand Your Business Model
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                         Understand The Challenges You Are Currently Facing 
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Research What’s Going In The Market 
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Analyse The Competitors & Trends 
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Formulate An Action Plan
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Identify The Best Solutions
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Implement & Upgrade The Strategy
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Bring The Potential Growth
                      </li>
                    </ul>
                  </Col>
                </Row>
                <div className="space32" />
                <div className="btn-area1" data-aos="fade-left" data-aos-duration={1200}>
                  <Link href="/consultation" className="vl-btn2">
                    Book Your Free Consultation Now!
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
                  <Image src={img13} alt="Get Your Solution Now Image" />
                </div>
                <Row>
                  <Col lg={6} md={6}>
                    <div className="img1 image-anime">
                      <div className="space30" />
                      <Image src={img14} alt="Get Your Solution Now Image" />
                    </div>
                  </Col>
                  <Col lg={6} md={6}>
                    <div className="img1 image-anime">
                      <div className="space30" />
                      <Image src={img15} alt="Get Your Solution Now Image" />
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

export default Blog
