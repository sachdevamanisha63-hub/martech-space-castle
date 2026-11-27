import case12 from 'public/assets/img/all-images/service/mtc/Don_t-Just-Survive-1200-X-700.png';
import check1 from 'public/assets/img/icons/check1.svg';
import Image from 'next/image';
// import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
// import { FaArrowRight, FaMagnifyingGlass } from 'react-icons/fa6';

const Service = () => {
  return (
    <>
      <div className="case-single-section-area sp5">
        <Container>
          <Row>
            <Col lg={12}>
              <div className="case-sider-widget-area rightside">
                <div className="img1 image-anime">
                  <Image src={case12} alt="Don't Just Survive Image" width={1200} height={460} className="img-fluid" />
                </div>
                <div className="space32" />
                <h3>Don't Just Survive, Upgrade With Us! Your Growth Deserves Better!</h3>
                <div className="space20" />
                <p>
                  Tired of outdated systems, poor online presence or fragmented tech stacks slowing down your growth? Relax, roadblocks are meant to strengthen your brand for the rest of the way. Building an unbeatable brand takes the exposure to several victories and failures, this is part and parcel and it goes a long-long way. You are not alone, we will navigate the way together. To dodge and get over the inefficient operations, clunky user experiences or lack of automation. You just talk it out, we will guide how these solutions can help you and which are the best for you.
                </p>
                <div className="space50" />
                <h3>Why Does Your Business Need Marketing Technology Solutions?</h3>
                <div className="space20" />
                <p>
                  Well, there can be uncountable reasons, here are some:
                </p>
                <div className="space12" />
                <Row>
                  <Col lg={4} md={6}>
                    <ul className="list p-0">
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Automate & Accelerate Growth
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Scale Without Stress
                      </li>
                    </ul>
                  </Col>
                  <Col lg={4} md={6}>
                    <ul className="list p-0">
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Go Where Your Customers Are
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Sell Smarter, Not Harder
                      </li>
                    </ul>
                  </Col>
                  <Col lg={4} md={6}>
                    <ul className="list p-0">
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Stay Future Ready With APIs
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Bug-Free, User Ready Platforms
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

export default Service
