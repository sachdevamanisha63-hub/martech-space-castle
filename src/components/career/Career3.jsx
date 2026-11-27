import work1 from 'public/assets/img/all-images/others/career.avif';
import element10 from 'public/assets/img/elements/elements10.png';
import element11 from 'public/assets/img/elements/elements11.png';
import logo1 from 'public/assets/img/icons/sub-logo1.svg';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa6';

const Career3 = () => {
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
                <h2 className="text-anime-style-3">Join the Castle of Marketing & Technology Excellence </h2>
                <div className="space16" />
                <p data-aos="fade-left" data-aos-duration={800}>
                  At MarTech Space Castle we believe that ideas come from the heart and minds of people who are passionate about what they do! Our team has marketers, strategists, designers/developers and others who focus on helping our  company succeed by providing effective marketing strategies and technological solutions. <br /> <br />
                  Looking for an environment where creativity is valued, where you can continue learning at all stages of your career, where collaboration occurs daily, and allow employees to develop professionally; you will find that we have it all! You will have the opportunity to participate in innovative projects, solve real-life business problems and create a fulfilling career while providing meaningful contributions to the brand image of businesses from every sector.
                </p>
                <div className="space24" />
                <div className="btn-area1" data-aos="fade-left" data-aos-duration={1000}>
                  <Link href="" className="vl-btn2">
                    Ready to Build Something Extraordinary?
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
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  )
}

export default Career3
