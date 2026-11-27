import icon1 from 'public/assets/img/icons/service-icon1.svg';
import icon5 from 'public/assets/img/icons/service-icon5.svg';
import icon6 from 'public/assets/img/icons/service-icon6.svg';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa6';

const service = [
  { image: icon1, title: 'Talk-It-Out Approach', dec: 'We believe in discussing your concerns and goals. Feel free to talk about your brand, challenges and expectations. Our business growth consultants provide solutions that fit well in your case.  ', number: 1 },
  { image: icon6, title: 'Smartly Picked Solutions', dec: 'We offer selective solutions that can help your brand sustain and grow faster. Not all services are made for you, we have the solution that is match made in heaven for your brand. ', number: 2 },
  { image: icon5, title: 'Affordable & Scalable', dec: 'Our solutions align with your budget and make your brand scale faster. We cut your costs and bring the unmatched expertise that paves the way for your unmatched growth.', number: 3 },
]

const Service = () => {
  return (
    <>
      <div className="service1-section-area sp5">
        <Container>
          <Row>
            <Col lg={12} md={12}>
                <div className="about6-header heading7 bg-heading">
                  <h2 className="text-anime-style-3">Here’s Why Business Owners Love To Work With Us</h2>
                  <div className="space50" />
                </div>    
            </Col>
          </Row>
          <Row>
            {service.map((item, idx) => (
              <Col lg={4} md={6} key={idx} data-aos="zoom-in" data-aos-duration={800 + idx * 100}>
                <div className="service1-boxarea">
                  <div className="icons">
                    <Image src={item.image} alt="Service Icon" />
                  </div>
                  <div className="arrow">
                    <Link href="/">
                      <FaArrowRight />
                    </Link>
                  </div>
                  <div className="space24" />
                  <Link href="/">{item.title}</Link>
                  <div className="space16" />
                  <p>{item.dec}</p>
                  <div className="space24" />
                  <h5>0{item.number}</h5>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </>
  )
}

export default Service
