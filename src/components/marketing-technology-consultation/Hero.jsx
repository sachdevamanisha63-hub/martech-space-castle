import hero1 from 'public/assets/img/all-images/bg/cta-bg.jpg';
import elements1 from 'public/assets/img/elements/elements1.png';
import elements16 from 'public/assets/img/elements/elements16.png';
import elements4 from 'public/assets/img/elements/elements4.png';
import elements5 from 'public/assets/img/elements/elements5.png';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaAngleRight } from 'react-icons/fa6';

const Hero = () => {
  return (
    <>
      <div
        className="inner-page-hero-area"
        style={{
          backgroundImage: `url(${hero1.src})`,
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
        }}>
        <Image src={elements5} alt="Element" className="elements5" />
        <Image src={elements4} alt="Element" className="elements4 img-fluid" width={641} height={419} />
        <Image src={elements1} alt="Element" className="elements1 keyframe5" />
        <Image src={elements16} alt="Element" className="elements16" />
        <Container>
          <Row>
            <Col lg={10} className="m-auto">
              <div className="inner-header text-center heading1">
                <h1 className="m-0">Marketing Technology Consultation</h1>
                <div className="space28" />
                <Link href="/">
                  Home <FaAngleRight /> Consultation <FaAngleRight /> <span>Technology Consultation</span>
                </Link>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  )
}

export default Hero
